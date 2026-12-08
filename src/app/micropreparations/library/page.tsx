import { MicroprepLibrary } from "@/components/microprep-library";
import { getMicroprepCollection } from "@/lib/micropreparations";
import { getTicketCollection } from "@/lib/tickets";

export default function LibraryPage() { const { tickets } = getTicketCollection(); return <MicroprepLibrary cards={getMicroprepCollection(tickets).cards} />; }
