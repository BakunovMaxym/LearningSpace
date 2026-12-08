"use client";

import { useMemo } from "react";
import { MicroprepTabs } from "@/components/microprep-tabs";
import { useMicroprepProgress } from "@/hooks/use-microprep-progress";
import { isDifficult, isDue } from "@/lib/microprep-srs";
import type { MicroprepCard } from "@/types/micropreparations";

export function MicroprepStats({ cards }: { cards: MicroprepCard[] }) {
  const { store, ready } = useMicroprepProgress();
  const data = useMemo(() => { const states = cards.map((card) => store.cards[card.cardId]); const today = new Date().toDateString(); const reviewsToday = store.reviewLog.filter((event) => new Date(event.at).toDateString() === today); const reviewed = states.filter(Boolean); const correct = reviewed.reduce((sum, state) => sum + (state?.correctReviews ?? 0), 0); const allReviews = reviewed.reduce((sum, state) => sum + (state?.reviews ?? 0), 0); return { newCards: states.filter((state) => !state || state.status === "new").length, reviewing: states.filter((state) => state?.status === "review").length, mastered: states.filter((state) => state?.status === "mastered").length, due: states.filter((state) => isDue(state)).length, lapses: reviewed.reduce((sum, state) => sum + (state?.lapses ?? 0), 0), reviewsToday: reviewsToday.length, recall: allReviews ? Math.round(correct / allReviews * 100) : 0, hard: cards.filter((card) => isDifficult(store.cards[card.cardId])).sort((a, b) => (store.cards[b.cardId]?.lapses ?? 0) - (store.cards[a.cardId]?.lapses ?? 0)).slice(0, 5) }; }, [cards, store]);
  const metrics = [["Усього карток", cards.length], ["Нові", data.newCards], ["Вивчаються", data.reviewing], ["Засвоєні", data.mastered], ["До повторення", data.due], ["Помилок", data.lapses], ["Повторень сьогодні", data.reviewsToday], ["Успішне пригадування", `${data.recall}%`]];
  return <main className="page-shell microprep-page"><MicroprepTabs active="stats" /><section className="microprep-page-title"><p className="eyebrow">Реальна історія повторень</p><h1>Статистика</h1></section>{!ready ? <div className="empty-state">Завантажуємо статистику…</div> : <><section className="stats-grid">{metrics.map(([label, value]) => <div key={String(label)}><span>{label}</span><strong>{value}</strong></div>)}</section><section className="hardest-cards"><h2>Найскладніші картки</h2>{data.hard.length ? <ol>{data.hard.map((card) => <li key={card.cardId}><span>{card.answer}</span><small>Білет #{card.ticketNumber} · {store.cards[card.cardId]?.lapses ?? 0} помилок</small></li>)}</ol> : <p>Поки недостатньо даних, щоб виділити складні картки.</p>}</section></>}</main>;
}
