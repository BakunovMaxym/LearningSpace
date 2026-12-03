import type { Ticket, TicketBlock } from "@/types/ticket";

function extract(value: unknown): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(extract).join(" ");
  if (value && typeof value === "object") return Object.values(value as Record<string, unknown>).map(extract).join(" ");
  return "";
}

export function ticketText(ticket: Ticket) { return [ticket.number, ticket.title, ticket.subtitle, ticket.tags, (ticket.content as TicketBlock[]).map(extract)].map(extract).join(" ").toLowerCase(); }
