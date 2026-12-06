import { TicketCatalog } from "@/components/ticket-catalog";
import { getTicketCollection } from "@/lib/tickets";
import { Suspense } from "react";

export default function HomePage() {
  const { tickets, issues } = getTicketCollection();
  return <main className="page-shell"><Suspense><TicketCatalog tickets={tickets} /></Suspense>{issues.length > 0 && <details className="mt-10 text-sm text-stone-500"><summary>Файли, які не вдалося завантажити: {issues.length}</summary><ul className="mt-2 list-disc pl-5">{issues.map((issue) => <li key={issue.file}>{issue.file}: {issue.message}</li>)}</ul></details>}</main>;
}
