"use client";

import Link from "next/link";
import { ArrowRight, Brain, CircleAlert, Layers3, Sparkles } from "lucide-react";
import { useMicroprepProgress } from "@/hooks/use-microprep-progress";
import { isDifficult } from "@/lib/microprep-srs";
import { MicroprepTabs } from "@/components/microprep-tabs";
import type { MicroprepCard } from "@/types/micropreparations";

export function MicroprepDashboard({ cards }: { cards: MicroprepCard[] }) {
  const { store, ready } = useMicroprepProgress();
  const stats = { all: cards.length, newCards: cards.filter((card) => !store.cards[card.cardId] || store.cards[card.cardId].mastery === "new").length, hard: cards.filter((card) => isDifficult(store.cards[card.cardId])).length, good: cards.filter((card) => store.cards[card.cardId]?.mastery === "good").length, easy: cards.filter((card) => store.cards[card.cardId]?.mastery === "easy").length };
  const modes = [{ id: "mixed", label: "Змішаний", description: "Пріоритетна вибірка з усіх карток", value: stats.all, icon: Layers3 }, { id: "all", label: "Усі картки", description: "Випадковий порядок без ваг", value: stats.all, icon: Brain }, { id: "hard", label: "Важкі картки", description: 'Відповіді "Знову" та "Важко"', value: stats.hard, icon: CircleAlert }, { id: "good", label: "Нормальні картки", description: "Правильно пригадані", value: stats.good, icon: Brain }, { id: "easy", label: "Легкі картки", description: "Відповіді були очевидними", value: stats.easy, icon: Brain }, { id: "new", label: "Нові картки", description: "Ще не оцінені картки", value: stats.newCards, icon: Sparkles }];
  return <main className="page-shell microprep-page"><MicroprepTabs active="study" /><section className="microprep-hero"><div><p className="eyebrow">Active recall · Dynamic priority</p><h1>Мікропрепарати</h1><p>Повторюйте будь-які картки будь-коли; складні з’являються частіше у змішаних сесіях.</p></div><div className="microprep-overview"><strong>{stats.all}</strong><span>доступні картки</span></div></section>{!ready ? <div className="empty-state">Завантажуємо ваш прогрес…</div> : <><section className="microprep-summary" aria-label="Статистика навчання"><div><span>Нові</span><strong>{stats.newCards}</strong></div><div><span>Важкі</span><strong>{stats.hard}</strong></div><div><span>Легкі</span><strong>{stats.easy}</strong></div></section><section className="study-mode-grid">{modes.map((mode) => { const Icon = mode.icon; return <Link key={mode.id} href={`/micropreparations/study?mode=${mode.id}`} className={`study-mode ${mode.id === "mixed" ? "is-recommended" : ""}`}><Icon size={20} /><div><span>{mode.id === "mixed" ? "Рекомендовано" : "Режим"}</span><h2>{mode.label}</h2><p>{mode.description}</p></div><b>{mode.value}</b><ArrowRight size={18} className="study-mode-arrow" /></Link>; })}</section></>}</main>;
}
