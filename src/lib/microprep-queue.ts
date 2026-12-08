import { isDifficult, isDue } from "@/lib/microprep-srs";
import type { MicroprepCard, MicroprepProgressStore, QueueOrder, StudyMode } from "@/types/micropreparations";

function shuffle<T>(items: T[]) { return [...items].sort(() => Math.random() - 0.5); }
export function buildStudyQueue(cards: MicroprepCard[], progress: MicroprepProgressStore, mode: StudyMode, order: QueueOrder, newLimit: number) {
  const now = new Date();
  let queue = cards.filter((card) => {
    const state = progress.cards[card.cardId];
    if (mode === "new") return !state || state.status === "new";
    if (mode === "due") return isDue(state, now);
    if (mode === "hard") return isDifficult(state);
    return true;
  });
  if (mode === "new") queue = queue.slice(0, Math.max(1, newLimit));
  if (order === "random") return shuffle(queue);
  if (order === "ticket") return queue.sort((a, b) => a.ticketNumber - b.ticketNumber || a.cardId.localeCompare(b.cardId));
  return queue.sort((a, b) => {
    const left = progress.cards[a.cardId], right = progress.cards[b.cardId];
    const score = (value: typeof left) => value ? value.lapses * 3 + (1 - value.correctReviews / Math.max(1, value.reviews)) * 2 + (3 - value.easeFactor) : 0;
    return score(right) - score(left) || a.ticketNumber - b.ticketNumber;
  });
}
