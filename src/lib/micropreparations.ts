import type { ImageBlock, Ticket } from "@/types/ticket";
import type { CardIssue, MicroprepCard, MicroprepCollection } from "@/types/micropreparations";

function isImageBlock(block: unknown): block is ImageBlock {
  return Boolean(block) && typeof block === "object" && (block as ImageBlock).type === "image";
}

export function getMicroprepCollection(tickets: Ticket[]): MicroprepCollection {
  const cards: MicroprepCard[] = [];
  const issues: CardIssue[] = [];
  const seen = new Set<string>();
  for (const ticket of tickets) {
    if (ticket.hasMicropreparations !== true) continue;
    for (const block of ticket.content.filter(isImageBlock)) {
      const imageUrl = block.url ?? block.src;
      const answer = block.alt?.trim() || block.caption?.trim();
      if (!block.id || !imageUrl || !answer) {
        issues.push({ cardId: block.id, ticketId: ticket.id, message: "Картка пропущена: потрібні id, URL та назва структури." });
        continue;
      }
      if (seen.has(block.id)) {
        issues.push({ cardId: block.id, ticketId: ticket.id, message: "Картка пропущена: дубльований ID зображення." });
        continue;
      }
      seen.add(block.id);
      cards.push({ cardId: block.id, ticketId: ticket.id, ticketNumber: ticket.number, ticketTitle: ticket.title, imageUrl, answer, caption: block.caption, tags: ticket.tags ?? [], difficulty: ticket.difficulty });
    }
  }
  return { cards: cards.sort((a, b) => a.ticketNumber - b.ticketNumber || a.cardId.localeCompare(b.cardId)), issues };
}
