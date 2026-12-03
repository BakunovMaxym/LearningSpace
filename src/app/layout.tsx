import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { ActiveTicketProvider } from "@/components/active-ticket";

export const metadata: Metadata = { title: "Гістологія — навчальні білети", description: "Зручний перегляд та вивчення білетів з гістології." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="uk" suppressHydrationWarning><body><ThemeProvider><ActiveTicketProvider><SiteHeader />{children}</ActiveTicketProvider></ThemeProvider></body></html>;
}
