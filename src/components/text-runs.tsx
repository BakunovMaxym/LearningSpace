import type { TextRun } from "@/types/ticket";

export function TextRuns({ runs }: { runs?: TextRun[] }) {
  return <>{runs?.map((run, index) => {
    const marks = run.marks ?? [];
    const className = [marks.includes("bold") && "font-semibold", marks.includes("italic") && "italic", marks.includes("underline") && "underline", marks.includes("highlight") && "rounded bg-amber-100 px-1 dark:bg-amber-950", marks.includes("definition") && "definition", marks.includes("code") && "rounded bg-stone-100 px-1 font-mono text-[.92em] dark:bg-stone-800"].filter(Boolean).join(" ");
    const content = <span className={className}>{run.text}</span>;
    return run.href ? <a key={index} href={run.href} className="text-teal-700 underline underline-offset-2 dark:text-teal-300">{content}</a> : <span key={index}>{content}</span>;
  })}</>;
}
