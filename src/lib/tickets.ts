import fs from "node:fs";
import path from "node:path";
import type { Ticket, TicketCollection } from "@/types/ticket";

const ticketsDirectory = path.join(process.cwd(), "src", "data", "tickets");

function isTicket(value: unknown): value is Ticket {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === "string" && typeof item.number === "number" && typeof item.title === "string" && Array.isArray(item.content);
}

export function getTicketCollection(): TicketCollection {
  if (!fs.existsSync(ticketsDirectory)) return { tickets: [], issues: [] };
  const files = fs.readdirSync(ticketsDirectory, { recursive: true }).filter((file) => typeof file === "string" && file.endsWith(".json"));
  const tickets: Ticket[] = [];
  const issues: TicketCollection["issues"] = [];
  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(ticketsDirectory, file as string), "utf8");
      const parsed: unknown = JSON.parse(raw);
      if (isTicket(parsed)) tickets.push(parsed);
      else issues.push({ file: String(file), message: "Бракує обов’язкових полів id, number, title або content." });
    } catch (error) {
      issues.push({ file: String(file), message: error instanceof Error ? error.message : "Не вдалося прочитати JSON." });
    }
  }
  return { tickets: tickets.sort((a, b) => a.number - b.number), issues };
}

export function getTicket(id: string) { return getTicketCollection().tickets.find((ticket) => ticket.id === id); }
