"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { getDriveImageUrl } from "@/components/drive-image";
import { MicroprepTabs } from "@/components/microprep-tabs";
import { useMicroprepProgress } from "@/hooks/use-microprep-progress";
import type { CardStatus, MicroprepCard } from "@/types/micropreparations";

export function MicroprepLibrary({ cards }: { cards: MicroprepCard[] }) {
  const { store, ready } = useMicroprepProgress();
  const [query, setQuery] = useState(""); const [tag, setTag] = useState(""); const [status, setStatus] = useState<"" | CardStatus>(""); const [ticket, setTicket] = useState("");
  const tags = [...new Set(cards.flatMap((card) => card.tags))].sort((a, b) => a.localeCompare(b, "uk"));
  const filtered = useMemo(() => cards.filter((card) => { const cardStatus = store.cards[card.cardId]?.status ?? "new"; const haystack = `${card.answer} ${card.ticketNumber} ${card.ticketTitle}`.toLowerCase(); return haystack.includes(query.toLowerCase()) && (!tag || card.tags.includes(tag)) && (!status || cardStatus === status) && (!ticket || `${card.ticketNumber} ${card.ticketTitle}`.toLowerCase().includes(ticket.toLowerCase())); }), [cards, query, status, store.cards, tag, ticket]);
  return <main className="page-shell microprep-page"><MicroprepTabs active="library" /><section className="microprep-page-title"><p className="eyebrow">Усі доступні картки</p><h1>Бібліотека</h1><p>{cards.length} картки з мікропрепаратами.</p></section><section className="library-filters"><label className="search-field"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Назва структури…" /></label><input value={ticket} onChange={(event) => setTicket(event.target.value)} placeholder="Номер або назва білета" /><select value={tag} onChange={(event) => setTag(event.target.value)}><option value="">Усі теги</option>{tags.map((value) => <option key={value}>{value}</option>)}</select><select value={status} onChange={(event) => setStatus(event.target.value as "" | CardStatus)}><option value="">Усі статуси</option><option value="new">Нові</option><option value="review">Вивчаються</option><option value="mastered">Засвоєні</option></select></section>{!ready ? <div className="empty-state">Завантажуємо ваш прогрес…</div> : filtered.length ? <div className="microprep-library-grid">{filtered.map((card) => { const cardStatus = store.cards[card.cardId]?.status ?? "new"; return <Link href={`/micropreparations/library/${card.cardId}`} key={card.cardId} className="microprep-library-card"><img src={getDriveImageUrl(card.imageUrl)} alt="" /><div><span className={`microprep-status is-${cardStatus}`}>{cardStatus === "new" ? "Нова" : cardStatus === "review" ? "Вивчається" : "Засвоєна"}</span><h2>{card.answer}</h2><p>Білет #{card.ticketNumber}: {card.ticketTitle}</p></div></Link>; })}</div> : <div className="empty-state">Карток за цими умовами немає.</div>}</main>;
}
