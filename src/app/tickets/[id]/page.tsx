import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { BackToTop } from "@/components/back-to-top";
import { StudyActions } from "@/components/study-actions";
import { TableOfContents } from "@/components/table-of-contents";
import { TicketNavigation } from "@/components/ticket-navigation";
import { TicketRenderer } from "@/components/ticket-renderer";
import { ticketTaxonomy } from "@/lib/taxonomy";
import { getTicketCollection } from "@/lib/tickets";
import { SetActiveTicket } from "@/components/active-ticket";
import { TicketHistoryGuard } from "@/components/ticket-history-guard";
import { BackToCatalogLink } from "@/components/back-to-catalog-link";
import { Suspense } from "react";

export function generateStaticParams() { return getTicketCollection().tickets.map((ticket) => ({ id: ticket.id })); }

export default async function TicketPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { tickets } = getTicketCollection();
  const index = tickets.findIndex((ticket) => ticket.id === id);
  if (index === -1) notFound();
  const ticket = tickets[index], taxonomy = ticketTaxonomy(ticket);
  return <main className="page-shell ticket-page"><SetActiveTicket number={ticket.number} title={ticket.title} /><Suspense><TicketHistoryGuard /><BackToCatalogLink /></Suspense><div className="ticket-layout"><aside className="desktop-sidebar"><TableOfContents content={ticket.content} /></aside><article className="min-w-0"><header className="ticket-header"><p className="eyebrow">Білет #{String(ticket.number).padStart(2, "0")} · {taxonomy.topics[0]}</p><h1>{ticket.title}</h1>{ticket.subtitle && <p className="ticket-subtitle">{ticket.subtitle}</p>}<div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-stone-500">{ticket.estimatedStudyTime && <span className="inline-flex items-center gap-1"><Clock size={15} />{ticket.estimatedStudyTime} хв</span>}{ticket.tags?.map((tag) => <span key={tag} className="tag">{tag}</span>)}</div><div className="mt-6"><StudyActions ticketId={ticket.id} /></div></header><div className="mobile-toc"><TableOfContents content={ticket.content} /></div><TicketRenderer content={ticket.content} /><Suspense><TicketNavigation tickets={tickets} currentTicketId={ticket.id} /></Suspense></article></div><BackToTop /></main>;
}
