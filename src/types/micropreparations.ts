export type Rating = "again" | "hard" | "good" | "easy";
export type Mastery = "new" | Rating;
export type StudyMode = "mixed" | "hard" | "good" | "easy" | "new" | "all";
export type QueueOrder = "random" | "difficult" | "ticket";

export interface MicroprepCard {
  cardId: string;
  ticketId: string;
  ticketNumber: number;
  ticketTitle: string;
  imageUrl: string;
  answer: string;
  caption?: string;
  tags: string[];
  difficulty?: string;
}

export interface CardProgress {
  cardId: string;
  mastery: Mastery;
  priority: number;
  totalReviews: number;
  consecutiveCorrect: number;
  againCount: number;
  lastReviewedAt?: string;
  /** Preserved only while migrating legacy SM-2 records. */
  repetitions?: number;
  lapses: number;
  correctReviews: number;
  lastRating?: Rating;
}

export interface ReviewEvent { cardId: string; rating: Rating; at: string }
export interface MicroprepProgressStore { version: 2; cards: Record<string, CardProgress>; reviewLog: ReviewEvent[] }
export interface CardIssue { cardId?: string; ticketId: string; message: string }
export interface MicroprepCollection { cards: MicroprepCard[]; issues: CardIssue[] }
