"use client";

import Link from "next/link";
import { BookOpen, Microscope } from "lucide-react";
import { useActiveTicket } from "@/components/active-ticket";
import { ThemeToggle } from "@/components/theme-provider";
import { usePathname } from "next/navigation";


export function SiteHeader() {
  const { ticket } = useActiveTicket();
  const pathname = usePathname()
  return <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[var(--page)]/90 backdrop-blur dark:border-stone-800">
    <div className="mx-auto flex h-15 max-w-7xl items-center justify-between px-4 sm:px-6">
      {ticket ? <Link href="/" className="header-ticket-title"><span>Білет #{String(ticket.number).padStart(2, "0")}</span>{ticket.title}</Link> : <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-stone-900 dark:text-stone-100"><span className="grid size-8 place-items-center rounded-lg bg-stone-800 text-stone-50 dark:bg-stone-100 dark:text-stone-900"><BookOpen size={17} /></span>Гістологія</Link>}
      {pathname !== "/"
      ? <div className="flex items-center gap-2"><Link href="/" className="header-microprep-link"><BookOpen size={17} /><span>Головна</span></Link><ThemeToggle /></div>
      : <div className="flex items-center gap-2"><Link href="/micropreparations" className="header-microprep-link"><Microscope size={17} /><span>Мікропрепарати</span></Link><ThemeToggle /></div>
}
    </div>
  </header>;
}
