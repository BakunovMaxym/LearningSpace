"use client";

import Link from "next/link";
import { ArrowUpRight, Bookmark, Clock, Tag } from "lucide-react";
import { usePersistentState } from "@/hooks/use-persistent-state";
import { ticketTaxonomy } from "@/lib/taxonomy";
import type { Ticket } from "@/types/ticket";

export function TicketCard({ ticket, catalogQuery }: { ticket: Ticket; catalogQuery: string }) {
  const [studied] = usePersistentState<string[]>("histology-studied", []);
  const [bookmarks] = usePersistentState<string[]>("histology-bookmarks", []);
  const { topics } = ticketTaxonomy(ticket);
  const isStudied = studied.includes(ticket.id), isSaved = bookmarks.includes(ticket.id);
  return <Link href={`/tickets/${ticket.id}${catalogQuery ? `?${catalogQuery}` : ""}`} className="ticket-card group"><div className="flex items-start justify-between gap-3"><span className={`ticket-number ${isStudied ? "is-studied" : isSaved ? "is-saved" : ""}`}>#{String(ticket.number).padStart(2, "0")}</span><span className="flex flex-wrap justify-end gap-1.5">{isSaved && <span className="ticket-status is-saved"><Bookmark size={12} />Збережено</span>}{isStudied && <span className="ticket-status is-studied">Вивчено</span>}</span></div><h2>{ticket.title}</h2>{ticket.subtitle && <p className="line-clamp-2 text-sm text-stone-600 dark:text-stone-400">{ticket.subtitle}</p>}<div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-4 text-xs text-stone-500"><span className="inline-flex items-center gap-1"><Tag size={13} />{topics[0]}</span>{ticket.estimatedStudyTime && <span className="inline-flex items-center gap-1"><Clock size={13} />{ticket.estimatedStudyTime} хв</span>}<ArrowUpRight size={16} className="ml-auto transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></div></Link>;
}
