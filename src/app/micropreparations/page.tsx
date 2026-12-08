import { MicroprepDashboard } from "@/components/microprep-dashboard";
import { getMicroprepCollection } from "@/lib/micropreparations";
import { getTicketCollection } from "@/lib/tickets";

export default function MicropreparationsPage() { const { tickets } = getTicketCollection(); return <MicroprepDashboard cards={getMicroprepCollection(tickets).cards} />; }
