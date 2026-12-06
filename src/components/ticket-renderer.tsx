import { AlertTriangle, CircleAlert, Info } from "lucide-react";
import { DriveImage } from "@/components/drive-image";
import { TextRuns } from "@/components/text-runs";
import type { CalloutBlock, HeadingBlock, ListBlock, ListItem, StepsBlock, TableBlock, TicketBlock } from "@/types/ticket";

function NestedList({ items, ordered = false }: { items: ListItem[]; ordered?: boolean }) {
  const Element = ordered ? "ol" : "ul";
  return <Element className={ordered ? "my-3 list-decimal space-y-2 pl-6 marker:font-medium" : "my-3 list-disc space-y-2 pl-6 marker:text-stone-400"}>{items.map((item) => <li key={item.id}><TextRuns runs={item.runs} />{(item.items ?? item.children)?.length ? <NestedList items={(item.items ?? item.children)!} ordered={ordered} /> : null}</li>)}</Element>;
}

function Callout({ block }: { block: CalloutBlock }) {
  const style = block.variant === "warning" ? "border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100" : block.variant === "important" ? "border-teal-300 bg-teal-50 text-teal-950 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-100" : "border-sky-300 bg-sky-50 text-sky-950 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-100";
  const Icon = block.variant === "warning" ? AlertTriangle : block.variant === "important" ? CircleAlert : Info;
  return <aside className={`my-6 border-l-4 px-4 py-3 ${style}`}><div className="flex gap-3"><Icon size={19} className="mt-0.5 shrink-0" /><div>{block.title && <p className="mb-1 font-semibold">{block.title}</p>}<p><TextRuns runs={block.runs} /></p></div></div></aside>;
}

function Steps({ block }: { block: StepsBlock }) {
  return <section className={`steps-block ${block.layout === "horizontal" ? "steps-horizontal" : ""}`} aria-label={block.title ?? "Послідовність"}>{block.title && <h3 className="list-title">{block.title}</h3>}<ol>{block.steps.map((step, index) => <li key={step.id ?? index}><span className="step-number" aria-hidden="true">{index + 1}</span><div className="step-body">{step.title && <h4>{step.title}</h4>}{step.runs && <p><TextRuns runs={step.runs} /></p>}</div></li>)}</ol></section>;
}

function Unsupported({ type }: { type: string }) { return <div className="renderer-error">Блок «{type}» не підтримується або має некоректну структуру.</div>; }

export function TicketRenderer({ content }: { content: TicketBlock[] }) {
  return <div className="ticket-content">{content.map((block) => {
    if (!block?.id || !block.type) return <Unsupported key={crypto.randomUUID()} type="невідомий" />;
    switch (block.type) {
      case "heading": { const heading = block as HeadingBlock; const Tag = `h${Math.min(Math.max(heading.level ?? 2, 2), 4)}` as "h2" | "h3" | "h4"; return <Tag id={heading.id} key={heading.id} className="scroll-mt-24">{heading.text}</Tag>; }
      case "paragraph": return "runs" in block && Array.isArray(block.runs) ? <p key={block.id}><TextRuns runs={block.runs} /></p> : <Unsupported key={block.id} type={block.type} />;
      case "list": { const list = block as ListBlock; return Array.isArray(list.items) ? <section key={block.id}>{list.title && <h3 className="list-title">{list.title}</h3>}<NestedList items={list.items} ordered={list.listType === "ordered"} /></section> : <Unsupported key={block.id} type={block.type} />; }
      case "table": { const table = block as TableBlock; return Array.isArray(table.columns) && Array.isArray(table.rows) ? <section key={block.id} className="my-7">{table.title && <h3 className="list-title">{table.title}</h3>}<div className="overflow-x-auto rounded-lg border border-stone-200 dark:border-stone-800"><table><thead><tr>{table.columns.map((column) => <th key={column.id}>{column.title}</th>)}</tr></thead><tbody>{table.rows.map((row) => <tr key={row.id}>{row.cells.map((cell, index) => <td key={index}>{typeof cell === "string" ? cell : <TextRuns runs={cell} />}</td>)}</tr>)}</tbody></table></div></section> : <Unsupported key={block.id} type={block.type} />; }
      case "callout": return "runs" in block && Array.isArray(block.runs) ? <Callout key={block.id} block={block as CalloutBlock} /> : <Unsupported key={block.id} type={block.type} />;
      case "steps": { const steps = block as StepsBlock; return Array.isArray(steps.steps) ? <Steps key={block.id} block={steps} /> : <Unsupported key={block.id} type={block.type} />; }
      case "image": return <DriveImage key={block.id} url={(block as { url?: string; src?: string }).url ?? (block as { src?: string }).src} alt={(block as { alt?: string }).alt} caption={(block as { caption?: string }).caption} />;
      case "formula": return <figure key={block.id} className="my-7 rounded-lg border border-stone-200 bg-stone-50 px-5 py-4 text-center font-serif text-xl dark:border-stone-800 dark:bg-stone-900">{(block as { formula?: string; text?: string }).formula ?? (block as { text?: string }).text}<figcaption className="mt-2 font-sans text-sm text-stone-500">{(block as { caption?: string }).caption}</figcaption></figure>;
      case "quote": return <blockquote key={block.id} className="my-7 border-l-2 border-stone-300 pl-4 italic text-stone-600 dark:border-stone-700 dark:text-stone-300"><p>{"runs" in block ? <TextRuns runs={(block as { runs?: never[] }).runs} /> : (block as { text?: string }).text}</p>{(block as { source?: string }).source && <footer className="mt-2 text-sm not-italic">— {(block as { source?: string }).source}</footer>}</blockquote>;
      case "divider": return <hr key={block.id} className="my-8 border-stone-200 dark:border-stone-800" />;
      default: return <Unsupported key={block.id} type={block.type} />;
    }
  })}</div>;
}
