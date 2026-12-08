import type { CardProgress, MicroprepProgressStore, Rating, ReviewEvent } from "@/types/micropreparations";

export const microprepProgressKey = "micropreparations_progress_v1";
export const emptyMicroprepProgress = (): MicroprepProgressStore => ({ version: 1, cards: {}, reviewLog: [] });

export function newCardProgress(cardId: string): CardProgress {
  return { cardId, repetitions: 0, lapses: 0, reviews: 0, correctReviews: 0, interval: 0, easeFactor: 2.5, status: "new" };
}

function addDays(now: Date, days: number) { return new Date(now.getTime() + days * 86_400_000).toISOString(); }
function addMinutes(now: Date, minutes: number) { return new Date(now.getTime() + minutes * 60_000).toISOString(); }

export function reviewProgress(current: CardProgress | undefined, rating: Rating, now = new Date()): CardProgress {
  const base = current ?? newCardProgress("unknown");
  const repetitions = base.repetitions + 1;
  const reviews = base.reviews + 1;
  let interval = base.interval;
  let easeFactor = base.easeFactor;
  let lapses = base.lapses;
  let nextReview: string;
  if (rating === "again") {
    lapses += 1;
    interval = 0;
    easeFactor = Math.max(1.3, easeFactor - 0.2);
    nextReview = addMinutes(now, 10);
  } else if (rating === "hard") {
    interval = base.interval <= 1 ? 1 : Math.max(1, Math.round(base.interval * 1.2));
    easeFactor = Math.max(1.3, easeFactor - 0.15);
    nextReview = addDays(now, interval);
  } else if (rating === "good") {
    interval = base.interval === 0 ? 1 : Math.max(2, Math.round(base.interval * easeFactor));
    easeFactor = Math.min(3.2, easeFactor + 0.03);
    nextReview = addDays(now, interval);
  } else {
    interval = base.interval === 0 ? 3 : Math.max(3, Math.round(base.interval * (easeFactor + 0.35)));
    easeFactor = Math.min(3.2, easeFactor + 0.15);
    nextReview = addDays(now, interval);
  }
  return { ...base, repetitions, reviews, correctReviews: base.correctReviews + (rating === "again" ? 0 : 1), lapses, interval, easeFactor, lastRating: rating, lastReview: now.toISOString(), nextReview, status: repetitions >= 3 && interval >= 14 ? "mastered" : "review" };
}

export function applyRating(store: MicroprepProgressStore, cardId: string, rating: Rating, now = new Date()): MicroprepProgressStore {
  const current = store.cards[cardId];
  const updated = { ...reviewProgress(current, rating, now), cardId };
  const event: ReviewEvent = { cardId, rating, at: now.toISOString() };
  return { version: 1, cards: { ...store.cards, [cardId]: updated }, reviewLog: [...store.reviewLog, event].slice(-1000) };
}

export function isDue(progress: CardProgress | undefined, now = new Date()) { return Boolean(progress?.nextReview && new Date(progress.nextReview).getTime() <= now.getTime()); }
export function isDifficult(progress: CardProgress | undefined) {
  if (!progress || progress.reviews < 2) return false;
  const successRate = progress.correctReviews / progress.reviews;
  return (progress.lapses >= 2 && successRate < 0.8) || (progress.easeFactor < 2.05 && progress.reviews >= 3);
}
