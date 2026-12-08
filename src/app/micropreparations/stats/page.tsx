import { MicroprepStats } from "@/components/microprep-stats";
import { getMicroprepCollection } from "@/lib/micropreparations";
import { getTicketCollection } from "@/lib/tickets";

export default function StatsPage() { const { tickets } = getTicketCollection(); return <MicroprepStats cards={getMicroprepCollection(tickets).cards} />; }
