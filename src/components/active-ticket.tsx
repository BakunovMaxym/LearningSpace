"use client";

import { createContext, useContext, useEffect, useState } from "react";

interface ActiveTicket { number: number; title: string }
const ActiveTicketContext = createContext<{ ticket: ActiveTicket | null; setTicket: (ticket: ActiveTicket | null) => void }>({ ticket: null, setTicket: () => undefined });

export function ActiveTicketProvider({ children }: { children: React.ReactNode }) {
  const [ticket, setTicket] = useState<ActiveTicket | null>(null);
  return <ActiveTicketContext.Provider value={{ ticket, setTicket }}>{children}</ActiveTicketContext.Provider>;
}

export function useActiveTicket() { return useContext(ActiveTicketContext); }

export function SetActiveTicket({ number, title }: ActiveTicket) {
  const { setTicket } = useActiveTicket();
  useEffect(() => { setTicket({ number, title }); return () => setTicket(null); }, [number, setTicket, title]);
  return null;
}
