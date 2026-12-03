"use client";

import { ListTree } from "lucide-react";
import { useState } from "react";
import type { HeadingBlock, TicketBlock } from "@/types/ticket";

export function TableOfContents({ content }: { content: TicketBlock[] }) {
  const [open, setOpen] = useState(false);
  const headings = content.filter((block): block is HeadingBlock => block.type === "heading" && typeof (block as HeadingBlock).text === "string");
  if (!headings.length) return null;
  return <nav className="toc" aria-label="Зміст білета"><button className="toc-toggle" onClick={() => setOpen(!open)} aria-expanded={open}><ListTree size={17} />Зміст</button><div className={`toc-links ${open ? "is-open" : ""}`}>{headings.map((heading) => <a key={heading.id} href={`#${heading.id}`} onClick={() => setOpen(false)} className={heading.level > 2 ? "pl-4" : ""}>{heading.text}</a>)}</div></nav>;
}
