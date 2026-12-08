"use client";

import Link from "next/link";
import { ArrowLeft, Check, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ImageDialog, MicroprepImage } from "@/components/microprep-image";
import { MicroprepTabs } from "@/components/microprep-tabs";
import { useMicroprepProgress } from "@/hooks/use-microprep-progress";
import { buildStudyQueue } from "@/lib/microprep-queue";
import type { MicroprepCard, QueueOrder, Rating, StudyMode } from "@/types/micropreparations";

const ratings: { id: Rating; label: string; key: string }[] = [{ id: "again", label: "Знову", key: "1" }, { id: "hard", label: "Важко", key: "2" }, { id: "good", label: "Добре", key: "3" }, { id: "easy", label: "Легко", key: "4" }];
const modes: StudyMode[] = ["mixed", "hard", "good", "easy", "new", "all"];

export function MicroprepStudy({ cards }: { cards: MicroprepCard[] }) {
  const searchParams = useSearchParams();
  const rawMode = searchParams.get("mode") as StudyMode;
  const mode = modes.includes(rawMode) ? rawMode : "mixed";
  const { store, ready, rate } = useMicroprepProgress();
  const [order, setOrder] = useState<QueueOrder>("random");
  const [newLimit, setNewLimit] = useState(10);
  const [queue, setQueue] = useState<{ cardId: string; returns: number }[] | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [reviewed, setReviewed] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const available = useMemo(() => buildStudyQueue(cards, store, mode, order, newLimit), [cards, store, mode, order, newLimit]);
  const byId = useMemo(() => new Map(cards.map((card) => [card.cardId, card])), [cards]);
  const current = queue?.[0] ? byId.get(queue[0].cardId) : undefined;
  const start = () => { setQueue(available.map((card) => ({ cardId: card.cardId, returns: 0 }))); setRevealed(false); setReviewed(0); };
  const rateCurrent = (rating: Rating) => {
    if (!current || !revealed) return;
    rate(current.cardId, rating);
    setQueue((existing) => { if (!existing) return existing; const [head, ...rest] = existing; return rating === "again" && head.returns < 1 && rest.length > 1 ? [...rest, { ...head, returns: head.returns + 1 }] : rest; });
    setReviewed((value) => value + 1); setRevealed(false);
  };
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || !current) return;
      if ((event.code === "Space" || event.key === "Enter") && !revealed) { event.preventDefault(); setRevealed(true); }
      const choice = ratings.find((rating) => rating.key === event.key); if (choice && revealed) { event.preventDefault(); rateCurrent(choice.id); }
    };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, [current, revealed]);
  const modeName = { mixed: "Змішаний режим", hard: "Важкі картки", good: "Нормальні картки", easy: "Легкі картки", new: "Нові картки", all: "Усі картки" }[mode];
  if (!ready) return <main className="page-shell microprep-page"><MicroprepTabs active="study" /><div className="empty-state">Завантажуємо навчальну сесію…</div></main>;
  if (queue === null) return <main className="page-shell microprep-page"><MicroprepTabs active="study" /><Link href="/micropreparations" className="back-link"><ArrowLeft size={17} />Мікропрепарати</Link><section className="session-setup"><p className="eyebrow">Навчальна сесія</p><h1>{modeName}</h1><p>{available.length ? `Готово карток: ${available.length}.` : "У цьому режимі поки немає карток."}</p>{mode === "mixed" && <p className="session-note">Черга формується ваговою випадковою вибіркою: складні картки потрапляють до неї частіше, а легкі не зникають.</p>}{mode === "new" && <label>Кількість нових карток<select value={newLimit} onChange={(event) => setNewLimit(Number(event.target.value))}>{[5, 10, 20, 30].map((value) => <option key={value} value={value}>{value}</option>)}</select></label>}{mode !== "mixed" && mode !== "all" && <label>Порядок<select value={order} onChange={(event) => setOrder(event.target.value as QueueOrder)}><option value="random">Вагова випадковість</option><option value="ticket">За номером білета</option></select></label>}<button className="primary-button" disabled={!available.length} onClick={start}>Почати сесію</button></section></main>;
  if (!current) return <main className="page-shell microprep-page"><MicroprepTabs active="study" /><section className="session-complete"><Check size={28} /><p className="eyebrow">Сесію завершено</p><h1>Гарна робота</h1><p>Оцінено карток: {reviewed}.</p><div><button className="button-secondary" onClick={start}><RotateCcw size={16} />Почати ще раз</button><Link href="/micropreparations" className="button-secondary">До огляду</Link></div></section></main>;
  return <main className="page-shell microprep-page"><MicroprepTabs active="study" /><div className="session-progress"><span>Оцінено: {reviewed}</span><span>У черзі: {queue.length}</span></div><section className={`flashcard ${revealed ? "is-revealed" : ""}`}><MicroprepImage url={current.imageUrl} onZoom={() => setZoomed(true)} /><div className="flashcard-content">{revealed ? <><p className="eyebrow">Відповідь</p><h1>{current.answer}</h1>{current.caption && current.caption !== current.answer && <p>{current.caption}</p>}<p className="flashcard-ticket">Білет #{current.ticketNumber}: {current.ticketTitle}</p><Link href={`/tickets/${current.ticketId}`} className="text-link">Відкрити білет</Link></> : <><p className="eyebrow">Мікропрепарат</p><h1>Яка структура зображена?</h1><button className="primary-button" onClick={() => setRevealed(true)}>Показати відповідь <kbd>Space</kbd></button></>}</div></section>{revealed && <div className="rating-row" aria-label="Оцініть пригадування">{ratings.map((rating) => <button key={rating.id} className={`rating-${rating.id}`} onClick={() => rateCurrent(rating.id)}>{rating.label}<kbd>{rating.key}</kbd></button>)}</div>}{zoomed && <ImageDialog url={current.imageUrl} onClose={() => setZoomed(false)} />}</main>;
}
