"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

export function TicketHistoryGuard() {
  const searchParams = useSearchParams();
  const catalogUrl = searchParams.toString() ? `/?${searchParams.toString()}` : "/";
  useEffect(() => {
    const returnToCatalog = () => window.location.replace(catalogUrl);
    window.addEventListener("popstate", returnToCatalog);
    return () => window.removeEventListener("popstate", returnToCatalog);
  }, [catalogUrl]);
  return null;
}
