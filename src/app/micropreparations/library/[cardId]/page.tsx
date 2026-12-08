import { notFound } from "next/navigation";
import { MicroprepDetail } from "@/components/microprep-detail";
import { getMicroprepCollection } from "@/lib/micropreparations";
import { getTicketCollection } from "@/lib/tickets";

export function generateStaticParams() { return getMicroprepCollection(getTicketCollection().tickets).cards.map((card) => ({ cardId: card.cardId })); }
export default async function CardDetailPage({ params }: { params: Promise<{ cardId: string }> }) { const { cardId } = await params; const card = getMicroprepCollection(getTicketCollection().tickets).cards.find((item) => item.cardId === cardId); if (!card) notFound(); return <MicroprepDetail card={card} />; }
