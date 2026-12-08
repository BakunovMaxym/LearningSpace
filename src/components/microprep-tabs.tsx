"use client";

import Link from "next/link";
import { BarChart3, BookOpenCheck, Library } from "lucide-react";

const tabs = [{ href: "/micropreparations", label: "Навчання", icon: BookOpenCheck }, { href: "/micropreparations/library", label: "Бібліотека", icon: Library }, { href: "/micropreparations/stats", label: "Статистика", icon: BarChart3 }];
export function MicroprepTabs({ active }: { active: "study" | "library" | "stats" }) {
  return <nav className="microprep-tabs" aria-label="Розділи мікропрепаратів">{tabs.map((tab) => { const Icon = tab.icon; const isActive = (active === "study" && tab.href === "/micropreparations") || active === "library" && tab.href.includes("library") || active === "stats" && tab.href.includes("stats"); return <Link key={tab.href} href={tab.href} className={isActive ? "is-active" : ""}><Icon size={16} />{tab.label}</Link>; })}</nav>;
}
