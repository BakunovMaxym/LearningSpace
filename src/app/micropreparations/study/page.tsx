import { Suspense } from "react";
import { MicroprepStudy } from "@/components/microprep-study";
import { getMicroprepCollection } from "@/lib/micropreparations";
import { getTicketCollection } from "@/lib/tickets";

export default function StudyPage() { const { tickets } = getTicketCollection(); return <Suspense><MicroprepStudy cards={getMicroprepCollection(tickets).cards} /></Suspense>; }
