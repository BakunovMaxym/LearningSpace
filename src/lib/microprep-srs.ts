import type { CardProgress, Mastery, MicroprepProgressStore, Rating, ReviewEvent } from "@/types/micropreparations";

export const microprepProgressKey = "micropreparations_progress_v1";
export const emptyMicroprepProgress = (): MicroprepProgressStore => ({ version: 2, cards: {}, reviewLog: [] });
export const basePriorities: Record<Mastery, number> = { new: 5, again: 8, hard: 6, good: 3, easy: 1 };

export function newCardProgress(cardId: string): CardProgress {
  return { cardId, mastery: "new", priority: basePriorities.new, totalReviews: 0, correctReviews: 0, lapses: 0, againCount: 0, consecutiveCorrect: 0 };
}

function clampPriority(value: number) { return Math.min(12, Math.max(0.5, Math.round(value * 100) / 100)); }

export function reviewProgress(current: CardProgress | undefined, rating: Rating, now = new Date()): CardProgress {
  const base = current ?? newCardProgress("unknown");
  const totalReviews = base.totalReviews + 1;
  let priority = base.priority;
  let mastery: Mastery = rating;
  let lapses = base.lapses;
  let againCount = base.againCount;
  let consecutiveCorrect = base.consecutiveCorrect;
  if (rating === "again") {
    lapses += 1;
    againCount += 1;
    consecutiveCorrect = 0;
    priority = Math.max(basePriorities.again, priority + 2.5 + Math.min(lapses, 3) * 0.35);
  } else if (rating === "hard") {
    consecutiveCorrect += 1;
    priority = Math.max(4.5, priority * 0.92 + 0.55);
  } else if (rating === "good") {
    consecutiveCorrect += 1;
    priority = Math.max(basePriorities.easy, priority * (0.76 - Math.min(consecutiveCorrect, 5) * 0.02));
  } else {
    consecutiveCorrect += 1;
    priority = Math.max(0.5, priority * (0.54 - Math.min(consecutiveCorrect, 5) * 0.01));
  }
  return { ...base, mastery, priority: clampPriority(priority), totalReviews, correctReviews: base.correctReviews + (rating === "again" ? 0 : 1), lapses, againCount, consecutiveCorrect, lastRating: rating, lastReviewedAt: now.toISOString() };
}

export function applyRating(store: MicroprepProgressStore, cardId: string, rating: Rating, now = new Date()): MicroprepProgressStore {
  const current = store.cards[cardId];
  const updated = { ...reviewProgress(current, rating, now), cardId };
  const event: ReviewEvent = { cardId, rating, at: now.toISOString() };
  return { version: 2, cards: { ...store.cards, [cardId]: updated }, reviewLog: [...store.reviewLog, event].slice(-1000) };
}

export function effectivePriority(progress: CardProgress | undefined, now = new Date()) {
  if (!progress) return basePriorities.new;
  const last = progress.lastReviewedAt ? new Date(progress.lastReviewedAt).getTime() : now.getTime();
  const elapsedDays = Math.max(0, (now.getTime() - last) / 86_400_000);
  return clampPriority(progress.priority + Math.min(1.5, elapsedDays * 0.04));
}

export function isDifficult(progress: CardProgress | undefined) {
  return progress?.mastery === "again" || progress?.mastery === "hard";
}

export function migrateMicroprepProgress(value: unknown): MicroprepProgressStore {
  if (!value || typeof value !== "object") return emptyMicroprepProgress();
  const data = value as { version?: number; cards?: Record<string, Record<string, unknown>>; reviewLog?: ReviewEvent[] };
  if (data.version === 2 && data.cards && Array.isArray(data.reviewLog)) {
    const cards: Record<string, CardProgress> = {};
    for (const [cardId, raw] of Object.entries(data.cards)) {
      const mastery = ["new", "again", "hard", "good", "easy"].includes(String(raw.mastery)) ? raw.mastery as Mastery : "new";
      cards[cardId] = { cardId, mastery, priority: typeof raw.priority === "number" ? clampPriority(raw.priority) : basePriorities[mastery], totalReviews: typeof raw.totalReviews === "number" ? raw.totalReviews : 0, correctReviews: typeof raw.correctReviews === "number" ? raw.correctReviews : 0, lapses: typeof raw.lapses === "number" ? raw.lapses : 0, againCount: typeof raw.againCount === "number" ? raw.againCount : 0, consecutiveCorrect: typeof raw.consecutiveCorrect === "number" ? raw.consecutiveCorrect : 0, lastRating: ["again", "hard", "good", "easy"].includes(String(raw.lastRating)) ? raw.lastRating as Rating : undefined, lastReviewedAt: typeof raw.lastReviewedAt === "string" ? raw.lastReviewedAt : undefined };
    }
    return { version: 2, cards, reviewLog: data.reviewLog.filter((event) => event && typeof event.cardId === "string" && typeof event.at === "string" && ["again", "hard", "good", "easy"].includes(event.rating)) };
  }
  if (data.version !== 1 || !data.cards) return emptyMicroprepProgress();
  const cards: Record<string, CardProgress> = {};
  for (const [cardId, legacy] of Object.entries(data.cards)) {
    const rating = legacy.lastRating as Rating | undefined;
    const mastery: Mastery = rating ?? (legacy.status === "mastered" ? "easy" : legacy.status === "review" ? "good" : "new");
    const totalReviews = Number(legacy.reviews ?? legacy.repetitions ?? 0);
    const correctReviews = Number(legacy.correctReviews ?? 0);
    const lapses = Number(legacy.lapses ?? 0);
    const priority = clampPriority(basePriorities[mastery] + Math.max(0, lapses - correctReviews * 0.08));
    cards[cardId] = { cardId, mastery, priority, totalReviews, correctReviews, lapses, againCount: lapses, consecutiveCorrect: rating && rating !== "again" ? Math.min(3, correctReviews) : 0, lastRating: rating, lastReviewedAt: typeof legacy.lastReview === "string" ? legacy.lastReview : undefined };
  }
  return { version: 2, cards, reviewLog: Array.isArray(data.reviewLog) ? data.reviewLog : [] };
}
