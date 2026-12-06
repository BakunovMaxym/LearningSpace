export type Mark = "bold" | "italic" | "underline" | "highlight" | "paragraph" | "code" | string;

export interface TextRun { text: string; marks?: Mark[]; href?: string }

export interface BaseBlock { id: string; type: string; importance?: number }
export interface HeadingBlock extends BaseBlock { type: "heading"; level: 1 | 2 | 3 | 4 | 5 | 6; text: string }
export interface ParagraphBlock extends BaseBlock { type: "paragraph"; runs: TextRun[] }
export interface ListItem { id: string; runs?: TextRun[]; items?: ListItem[]; children?: ListItem[] }
export interface ListBlock extends BaseBlock { type: "list"; title?: string; listType?: "ordered" | "unordered"; items: ListItem[] }
export interface TableColumn { id: string; title: string }
export interface TableRow { id: string; cells: (TextRun[] | string)[] }
export interface TableBlock extends BaseBlock { type: "table"; title?: string; columns: TableColumn[]; rows: TableRow[] }
export interface CalloutBlock extends BaseBlock { type: "callout"; variant?: "important" | "note" | "warning"; title?: string; runs: TextRun[] }
export interface Step { id: string; title?: string; runs?: TextRun[] }
export interface StepsBlock extends BaseBlock { type: "steps"; title?: string; layout?: "vertical" | "horizontal"; steps: Step[] }
export interface ImageBlock extends BaseBlock { type: "image"; src?: string; url?: string; caption?: string; alt?: string }
export interface FormulaBlock extends BaseBlock { type: "formula"; formula?: string; text?: string; caption?: string }
export interface QuoteBlock extends BaseBlock { type: "quote"; runs?: TextRun[]; text?: string; source?: string }
export interface DividerBlock extends BaseBlock { type: "divider" }
export type TicketBlock = HeadingBlock | ParagraphBlock | ListBlock | TableBlock | CalloutBlock | StepsBlock | ImageBlock | FormulaBlock | QuoteBlock | DividerBlock | (BaseBlock & Record<string, unknown>);

export interface TicketImage { id?: string; src?: string; url?: string; caption?: string; alt?: string }
export interface Ticket {
  schemaVersion?: string;
  id: string;
  number: number;
  title: string;
  subtitle?: string;
  tags?: string[];
  topics?: string[];
  categories?: string[];
  difficulty?: "easy" | "medium" | "hard" | string;
  estimatedStudyTime?: number;
  hasMicropreparations?: boolean;
  content: TicketBlock[];
  images?: TicketImage[];
  references?: unknown[];
  metadata?: { status?: string; updatedAt?: string | null };
}

export interface TicketIssue { file: string; message: string }
export interface TicketCollection { tickets: Ticket[]; issues: TicketIssue[] }
