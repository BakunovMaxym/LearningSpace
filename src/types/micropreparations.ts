export type Rating = "again" | "hard" | "good" | "easy";
export type CardStatus = "new" | "review" | "mastered";
export type StudyMode = "due" | "new" | "hard" | "all";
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
  repetitions: number;
  lapses: number;
  reviews: number;
  correctReviews: number;
  lastReview?: string;
  nextReview?: string;
  interval: number;
  easeFactor: number;
  lastRating?: Rating;
  status: CardStatus;
}

export interface ReviewEvent { cardId: string; rating: Rating; at: string }
export interface MicroprepProgressStore { version: 1; cards: Record<string, CardProgress>; reviewLog: ReviewEvent[] }
export interface CardIssue { cardId?: string; ticketId: string; message: string }
export interface MicroprepCollection { cards: MicroprepCard[]; issues: CardIssue[] }
