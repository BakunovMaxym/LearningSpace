import { ticketTaxonomy } from "@/lib/taxonomy";
import { ticketText } from "@/lib/ticket-search";
import type { Ticket } from "@/types/ticket";

export type TicketSort = "number" | "title";
export interface CatalogFilters { query: string; topic: string; category: string; tag: string; savedOnly: boolean; micropreparationsOnly: boolean; sort: TicketSort }

export const defaultCatalogFilters: CatalogFilters = { query: "", topic: "", category: "", tag: "", savedOnly: false, micropreparationsOnly: false, sort: "number" };

export function filtersFromSearchParams(params: URLSearchParams): CatalogFilters {
  const sort = params.get("sort");
  return { query: params.get("q") ?? "", topic: params.get("topic") ?? "", category: params.get("category") ?? "", tag: params.get("tag") ?? "", savedOnly: params.get("saved") === "1", micropreparationsOnly: params.get("micro") === "1", sort: sort === "title" ? "title" : "number" };
}

export function filtersToSearchParams(filters: CatalogFilters) {
  const params = new URLSearchParams();
  if (filters.query) params.set("q", filters.query);
  if (filters.topic) params.set("topic", filters.topic);
  if (filters.category) params.set("category", filters.category);
  if (filters.tag) params.set("tag", filters.tag);
  if (filters.savedOnly) params.set("saved", "1");
  if (filters.micropreparationsOnly) params.set("micro", "1");
  if (filters.sort !== "number") params.set("sort", filters.sort);
  return params;
}

export function filterTickets(tickets: Ticket[], filters: CatalogFilters, bookmarks: string[] = []) {
  return tickets.filter((ticket) => {
    const taxonomy = ticketTaxonomy(ticket);
    return ticketText(ticket).includes(filters.query.trim().toLowerCase()) && (!filters.topic || taxonomy.topics.includes(filters.topic)) && (!filters.category || taxonomy.categories.includes(filters.category)) && (!filters.tag || ticket.tags?.includes(filters.tag)) && (!filters.savedOnly || bookmarks.includes(ticket.id)) && (!filters.micropreparationsOnly || ticket.hasMicropreparations === true);
  }).sort((a, b) => filters.sort === "number" ? a.number - b.number : a.title.localeCompare(b.title, "uk"));
}
