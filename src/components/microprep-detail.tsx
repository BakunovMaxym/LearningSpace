"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ImageDialog, MicroprepImage } from "@/components/microprep-image";
import { useMicroprepProgress } from "@/hooks/use-microprep-progress";
import type { MicroprepCard } from "@/types/micropreparations";
import { useState } from "react";

export function MicroprepDetail({ card }: { card: MicroprepCard }) {
  const { store, ready } = useMicroprepProgress(); const [zoomed, setZoomed] = useState(false); const progress = store.cards[card.cardId]; const status = progress?.mastery ?? "new"; const label = ({ new: "Нова", again: "Не пригадана", hard: "Важка", good: "Нормальна", easy: "Легка" })[status];
  return <main className="page-shell microprep-page"><Link href="/micropreparations/library" className="back-link"><ArrowLeft size={17} />Бібліотека карток</Link><section className="microprep-detail"><div><MicroprepImage url={card.imageUrl} onZoom={() => setZoomed(true)} /></div><div><span className={`microprep-status is-${status}`}>{label}</span><p className="eyebrow">Мікропрепарат</p><h1>{card.answer}</h1>{card.caption && card.caption !== card.answer && <p>{card.caption}</p>}<p className="flashcard-ticket">Білет #{card.ticketNumber}: {card.ticketTitle}</p><Link href={`/tickets/${card.ticketId}`} className="text-link">Відкрити білет</Link>{ready && progress && <dl className="card-progress"><div><dt>Повторень</dt><dd>{progress.totalReviews}</dd></div><div><dt>Помилок</dt><dd>{progress.lapses}</dd></div><div><dt>Пріоритет</dt><dd>{progress.priority}</dd></div></dl>}</div></section>{zoomed && <ImageDialog url={card.imageUrl} onClose={() => setZoomed(false)} />}</main>;
}
