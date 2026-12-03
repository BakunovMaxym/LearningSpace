"use client";

import { useEffect } from "react";

export function TicketHistoryGuard() {
  useEffect(() => {
    const returnToCatalog = () => window.location.replace("/");
    window.addEventListener("popstate", returnToCatalog);
    return () => window.removeEventListener("popstate", returnToCatalog);
  }, []);
  return null;
}
