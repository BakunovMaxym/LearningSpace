"use client";

import Link from "next/link";
import { ArrowRight, Brain, CircleAlert, Clock3, Sparkles } from "lucide-react";
import { useMicroprepProgress } from "@/hooks/use-microprep-progress";
import { isDifficult, isDue } from "@/lib/microprep-srs";
import { MicroprepTabs } from "@/components/microprep-tabs";
import type { MicroprepCard } from "@/types/micropreparations";

export function MicroprepDashboard({ cards }: { cards: MicroprepCard[] }) {
  const { store, ready } = useMicroprepProgress();
  const stats = { all: cards.length, newCards: cards.filter((card) => !store.cards[card.cardId] || store.cards[card.cardId].status === "new").length, due: cards.filter((card) => isDue(store.cards[card.cardId])).length, hard: cards.filter((card) => isDifficult(store.cards[card.cardId])).length };
  const modes = [{ id: "due", label: "До повторення", description: "Картки з датою повторення на сьогодні", value: stats.due, icon: Clock3 }, { id: "new", label: "Нові картки", description: "Ще не оцінені картки", value: stats.newCards, icon: Sparkles }, { id: "hard", label: "Складні картки", description: "Потребують додаткової уваги", value: stats.hard, icon: CircleAlert }, { id: "all", label: "Усі картки", description: "Повний набір мікропрепаратів", value: stats.all, icon: Brain }];
  return <main className="page-shell microprep-page"><MicroprepTabs active="study" /><section className="microprep-hero"><div><p className="eyebrow">Active recall · Spaced repetition</p><h1>Мікропрепарати</h1><p>Розпізнавайте структури за зображеннями та повертайтеся до них у потрібний момент.</p></div><div className="microprep-overview"><strong>{stats.all}</strong><span>доступні картки</span></div></section>{!ready ? <div className="empty-state">Завантажуємо ваш прогрес…</div> : <><section className="microprep-summary" aria-label="Статистика навчання"><div><span>Нові</span><strong>{stats.newCards}</strong></div><div><span>До повторення</span><strong>{stats.due}</strong></div><div><span>Складні</span><strong>{stats.hard}</strong></div></section><section className="study-mode-grid">{modes.map((mode) => { const Icon = mode.icon; return <Link key={mode.id} href={`/micropreparations/study?mode=${mode.id}`} className={`study-mode ${mode.id === "due" ? "is-recommended" : ""}`}><Icon size={20} /><div><span>{mode.id === "due" ? "Рекомендовано" : "Режим"}</span><h2>{mode.label}</h2><p>{mode.description}</p></div><b>{mode.value}</b><ArrowRight size={18} className="study-mode-arrow" /></Link>; })}</section></>}</main>;
}
