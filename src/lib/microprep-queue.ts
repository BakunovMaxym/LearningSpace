import { effectivePriority } from "@/lib/microprep-srs";
import type { MicroprepCard, MicroprepProgressStore, QueueOrder, StudyMode } from "@/types/micropreparations";

function shuffle<T>(items: T[]) { return [...items].sort(() => Math.random() - 0.5); }
function weightedOrder(cards: MicroprepCard[], progress: MicroprepProgressStore, limit = cards.length) {
  const pool = [...cards]; const result: MicroprepCard[] = [];
  while (pool.length && result.length < limit) {
    const total = pool.reduce((sum, card) => sum + effectivePriority(progress.cards[card.cardId]), 0);
    let pick = Math.random() * total;
    let index = 0;
    for (; index < pool.length - 1; index += 1) { pick -= effectivePriority(progress.cards[pool[index].cardId]); if (pick <= 0) break; }
    result.push(pool.splice(index, 1)[0]);
  }
  return result;
}
export function buildStudyQueue(cards: MicroprepCard[], progress: MicroprepProgressStore, mode: StudyMode, order: QueueOrder, newLimit: number) {
  let queue = cards.filter((card) => {
    const state = progress.cards[card.cardId];
    if (mode === "new") return !state || state.mastery === "new";
    if (mode === "hard") return state?.mastery === "again" || state?.mastery === "hard";
    if (mode === "good") return state?.mastery === "good";
    if (mode === "easy") return state?.mastery === "easy";
    return true;
  });
  if (mode === "new") queue = queue.slice(0, Math.max(1, newLimit));
  if (mode === "mixed") return weightedOrder(queue, progress, Math.round(queue.length/3));
  if (mode === "all") return shuffle(queue);
  if (order === "ticket") return queue.sort((a, b) => a.ticketNumber - b.ticketNumber || a.cardId.localeCompare(b.cardId));
  return weightedOrder(queue, progress);
}
