"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useSearchParams } from "next/navigation";

export function BackToCatalogLink() {
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  return <Link href={query ? `/?${query}` : "/"} className="back-link"><ArrowLeft size={17} />Усі білети</Link>;
}
