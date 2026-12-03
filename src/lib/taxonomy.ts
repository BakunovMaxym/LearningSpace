import type { Ticket } from "@/types/ticket";

const rules = [
  { match: /суглоб|хрящ|кістк/i, topic: "Опорно-рухова система", category: "Сполучні тканини" },
  { match: /м’яз|міоцит|скороч/i, topic: "М’язові тканини", category: "Загальна гістологія" },
  { match: /сполучн|матрикс|глікозаміноглікан|гаг/i, topic: "Сполучні тканини", category: "Загальна гістологія" },
];

export function ticketTaxonomy(ticket: Ticket) {
  const haystack = [ticket.title, ticket.subtitle, ...(ticket.tags ?? [])].join(" ");
  const matched = rules.find((rule) => rule.match.test(haystack));
  return {
    topics: ticket.topics?.length ? ticket.topics : matched ? [matched.topic] : ["Інше"],
    categories: ticket.categories?.length ? ticket.categories : matched ? [matched.category] : ["Загальна гістологія"],
  };
}
