import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Ticket } from "@/types/ticket";

export function TicketNavigation({ previous, next }: { previous?: Ticket; next?: Ticket }) {
  return <nav className="mt-12 grid gap-3 border-t border-stone-200 pt-6 sm:grid-cols-2 dark:border-stone-800" aria-label="Навігація білетами">{previous ? <Link replace href={`/tickets/${previous.id}`} className="nav-ticket"><ArrowLeft size={18} /><span><small>Попередній</small>{previous.title}</span></Link> : <span />}{next ? <Link replace href={`/tickets/${next.id}`} className="nav-ticket justify-self-stretch sm:justify-end sm:text-right"><span><small>Наступний</small>{next.title}</span><ArrowRight size={18} /></Link> : null}</nav>;
}
