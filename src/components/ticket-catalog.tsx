"use client";

import { Bookmark, Microscope, Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { TicketCard } from "@/components/ticket-card";
import { usePersistentState } from "@/hooks/use-persistent-state";
import { ticketTaxonomy } from "@/lib/taxonomy";
import { defaultCatalogFilters, filterTickets, filtersFromSearchParams, filtersToSearchParams, type TicketSort } from "@/lib/catalog-filters";
import type { Ticket } from "@/types/ticket";

export function TicketCatalog({ tickets }: { tickets: Ticket[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initialFilters = filtersFromSearchParams(searchParams);
  const [query, setQuery] = useState(initialFilters.query);
  const [topic, setTopic] = useState(initialFilters.topic);
  const [category, setCategory] = useState(initialFilters.category);
  const [tag, setTag] = useState(initialFilters.tag);
  const [savedOnly, setSavedOnly] = useState(initialFilters.savedOnly);
  const [micropreparationsOnly, setMicropreparationsOnly] = useState(initialFilters.micropreparationsOnly);
  const [sort, setSort] = useState<TicketSort>(initialFilters.sort);
  const [studied] = usePersistentState<string[]>("histology-studied", []);
  const [bookmarks] = usePersistentState<string[]>("histology-bookmarks", []);
  const topics = [...new Set(tickets.flatMap((ticket) => ticketTaxonomy(ticket).topics))].sort();
  const categories = [...new Set(tickets.flatMap((ticket) => ticketTaxonomy(ticket).categories))].sort();
  const tags = [...new Set(tickets.flatMap((ticket) => ticket.tags ?? []))].sort((a, b) => a.localeCompare(b, "uk"));
  const filters = { query, topic, category, tag, savedOnly, micropreparationsOnly, sort };
  const filterQuery = filtersToSearchParams(filters).toString();
  useEffect(() => {
    if (filterQuery !== searchParams.toString()) router.replace(filterQuery ? `${pathname}?${filterQuery}` : pathname, { scroll: false });
  }, [filterQuery, pathname, router, searchParams]);
  const filtered = useMemo(() => filterTickets(tickets, filters, bookmarks), [tickets, filters, bookmarks]);
  const progress = tickets.length ? Math.round((studied.length / tickets.length) * 100) : 0;
  const reset = () => { setQuery(defaultCatalogFilters.query); setTopic(defaultCatalogFilters.topic); setCategory(defaultCatalogFilters.category); setTag(defaultCatalogFilters.tag); setSavedOnly(defaultCatalogFilters.savedOnly); setMicropreparationsOnly(defaultCatalogFilters.micropreparationsOnly); setSort(defaultCatalogFilters.sort); };
  return <>
    <section className="mb-8 grid gap-5 border-b border-stone-200 pb-8 dark:border-stone-800 lg:grid-cols-[1fr_auto] lg:items-end"><div><p className="eyebrow">Навчальні білети</p><h1>Гістологія без зайвого</h1><p className="mt-3 max-w-2xl text-stone-600 dark:text-stone-400">Знаходьте теми, повертайтеся до важливих білетів і відстежуйте власний прогрес.</p></div><div className="min-w-52"><div className="mb-2 flex justify-between text-sm"><span>Вивчено</span><span>{progress}%</span></div><div className="h-2 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800"><div className="h-full rounded-full bg-teal-700 transition-all dark:bg-teal-400" style={{ width: `${progress}%` }} /></div><p className="mt-2 text-xs text-stone-500">{studied.length} з {tickets.length} білетів · {bookmarks.length} у закладках</p></div></section>
    <section aria-label="Пошук і фільтри" className="mb-7 space-y-3"><label className="search-field"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Номер, назва, термін або текст…" aria-label="Пошук білетів" /></label><div className="flex flex-wrap gap-2"><span className="filter-label"><SlidersHorizontal size={15} />Фільтри</span><select value={topic} onChange={(event) => setTopic(event.target.value)} aria-label="Тема"><option value="">Усі теми</option>{topics.map((value) => <option key={value}>{value}</option>)}</select><select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Категорія"><option value="">Усі категорії</option>{categories.map((value) => <option key={value}>{value}</option>)}</select><select value={tag} onChange={(event) => setTag(event.target.value)} aria-label="Тег"><option value="">Усі теги</option>{tags.map((value) => <option key={value}>{value}</option>)}</select><button onClick={() => setSavedOnly((value) => !value)} className={`saved-filter ${savedOnly ? "is-active" : ""}`} aria-pressed={savedOnly}><Bookmark size={15} />Збережені</button><button onClick={() => setMicropreparationsOnly((value) => !value)} className={`micropreparations-filter ${micropreparationsOnly ? "is-active" : ""}`} aria-pressed={micropreparationsOnly}><Microscope size={15} />Мікропрепарати</button><select value={sort} onChange={(event) => setSort(event.target.value as TicketSort)} aria-label="Сортування"><option value="number">За номером</option><option value="title">За назвою</option></select>{(query || topic || category || tag || savedOnly || micropreparationsOnly || sort !== "number") && <button onClick={reset} className="text-sm text-stone-500 underline underline-offset-4 hover:text-stone-950 dark:hover:text-white">Скинути</button>}</div></section>
    <p className="mb-4 text-sm text-stone-500">Знайдено: {filtered.length}</p>{filtered.length ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{filtered.map((ticket) => <TicketCard key={ticket.id} ticket={ticket} catalogQuery={filterQuery} />)}</div> : <div className="empty-state">Нічого не знайдено. Спробуйте змінити запит або фільтри.</div>}
  </>;
}
