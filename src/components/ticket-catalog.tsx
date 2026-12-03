"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { TicketCard } from "@/components/ticket-card";
import { usePersistentState } from "@/hooks/use-persistent-state";
import { ticketTaxonomy } from "@/lib/taxonomy";
import { ticketText } from "@/lib/ticket-search";
import type { Ticket } from "@/types/ticket";

type Sort = "number" | "title";
export function TicketCatalog({ tickets }: { tickets: Ticket[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const [category, setCategory] = useState("");
  const [tag, setTag] = useState("");
  const [sort, setSort] = useState<Sort>("number");
  const [studied] = usePersistentState<string[]>("histology-studied", []);
  const [bookmarks] = usePersistentState<string[]>("histology-bookmarks", []);
  const topics = [...new Set(tickets.flatMap((ticket) => ticketTaxonomy(ticket).topics))].sort();
  const categories = [...new Set(tickets.flatMap((ticket) => ticketTaxonomy(ticket).categories))].sort();
  const tags = [...new Set(tickets.flatMap((ticket) => ticket.tags ?? []))].sort((a, b) => a.localeCompare(b, "uk"));
  const filtered = useMemo(() => tickets.filter((ticket) => {
    const taxonomy = ticketTaxonomy(ticket);
    return ticketText(ticket).includes(query.trim().toLowerCase()) && (!topic || taxonomy.topics.includes(topic)) && (!category || taxonomy.categories.includes(category)) && (!tag || ticket.tags?.includes(tag));
  }).sort((a, b) => sort === "number" ? a.number - b.number : a.title.localeCompare(b.title, "uk")), [tickets, query, topic, category, tag, sort]);
  const progress = tickets.length ? Math.round((studied.length / tickets.length) * 100) : 0;
  const reset = () => { setQuery(""); setTopic(""); setCategory(""); setTag(""); };
  return <>
    <section className="mb-8 grid gap-5 border-b border-stone-200 pb-8 dark:border-stone-800 lg:grid-cols-[1fr_auto] lg:items-end"><div><p className="eyebrow">Навчальні білети</p><h1>Гістологія без зайвого</h1><p className="mt-3 max-w-2xl text-stone-600 dark:text-stone-400">Знаходьте теми, повертайтеся до важливих білетів і відстежуйте власний прогрес.</p></div><div className="min-w-52"><div className="mb-2 flex justify-between text-sm"><span>Вивчено</span><span>{progress}%</span></div><div className="h-2 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800"><div className="h-full rounded-full bg-teal-700 transition-all dark:bg-teal-400" style={{ width: `${progress}%` }} /></div><p className="mt-2 text-xs text-stone-500">{studied.length} з {tickets.length} білетів · {bookmarks.length} у закладках</p></div></section>
    <section aria-label="Пошук і фільтри" className="mb-7 space-y-3"><label className="search-field"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Номер, назва, термін або текст…" aria-label="Пошук білетів" /></label><div className="flex flex-wrap gap-2"><span className="filter-label"><SlidersHorizontal size={15} />Фільтри</span><select value={topic} onChange={(event) => setTopic(event.target.value)} aria-label="Тема"><option value="">Усі теми</option>{topics.map((value) => <option key={value}>{value}</option>)}</select><select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Категорія"><option value="">Усі категорії</option>{categories.map((value) => <option key={value}>{value}</option>)}</select><select value={tag} onChange={(event) => setTag(event.target.value)} aria-label="Тег"><option value="">Усі теги</option>{tags.map((value) => <option key={value}>{value}</option>)}</select><select value={sort} onChange={(event) => setSort(event.target.value as Sort)} aria-label="Сортування"><option value="number">За номером</option><option value="title">За назвою</option></select>{(query || topic || category || tag) && <button onClick={reset} className="text-sm text-stone-500 underline underline-offset-4 hover:text-stone-950 dark:hover:text-white">Скинути</button>}</div></section>
    <p className="mb-4 text-sm text-stone-500">Знайдено: {filtered.length}</p>{filtered.length ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{filtered.map((ticket) => <TicketCard key={ticket.id} ticket={ticket} />)}</div> : <div className="empty-state">Нічого не знайдено. Спробуйте змінити запит або фільтри.</div>}
  </>;
}
