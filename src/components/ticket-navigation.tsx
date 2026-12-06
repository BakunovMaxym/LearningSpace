"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { usePersistentState } from "@/hooks/use-persistent-state";
import { filterTickets, filtersFromSearchParams } from "@/lib/catalog-filters";
import type { Ticket } from "@/types/ticket";

export function TicketNavigation({ tickets, currentTicketId }: { tickets: Ticket[]; currentTicketId: string }) {
  const searchParams = useSearchParams();
  const [bookmarks] = usePersistentState<string[]>("histology-bookmarks", []);
  const filteredTickets = filterTickets(tickets, filtersFromSearchParams(searchParams), bookmarks);
  const index = filteredTickets.findIndex((ticket) => ticket.id === currentTicketId);
  const previous = filteredTickets[index - 1], next = filteredTickets[index + 1];
  const query = searchParams.toString();
  const hrefFor = (ticket: Ticket) => `/tickets/${ticket.id}${query ? `?${query}` : ""}`;
  return <nav className="mt-12 grid gap-3 border-t border-stone-200 pt-6 sm:grid-cols-2 dark:border-stone-800" aria-label="Навігація білетами">{previous ? <Link replace href={hrefFor(previous)} className="nav-ticket"><ArrowLeft size={18} /><span><small>Попередній</small>{previous.title}</span></Link> : <span />}{next ? <Link replace href={hrefFor(next)} className="nav-ticket justify-self-stretch sm:justify-end sm:text-right"><span><small>Наступний</small>{next.title}</span><ArrowRight size={18} /></Link> : null}</nav>;
}
