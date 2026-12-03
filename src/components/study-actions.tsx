"use client";

import { Bookmark, BookmarkCheck, Check } from "lucide-react";
import { usePersistentState } from "@/hooks/use-persistent-state";

export function StudyActions({ ticketId }: { ticketId: string }) {
  const [bookmarks, setBookmarks] = usePersistentState<string[]>("histology-bookmarks", []);
  const [studied, setStudied] = usePersistentState<string[]>("histology-studied", []);
  const bookmarked = bookmarks.includes(ticketId), done = studied.includes(ticketId);
  const toggle = (list: string[], set: (value: string[]) => void, item: string) => set(list.includes(item) ? list.filter((id) => id !== item) : [...list, item]);
  return <div className="flex flex-wrap gap-2"><button onClick={() => toggle(bookmarks, setBookmarks, ticketId)} className={`button-secondary ${bookmarked ? "is-active" : ""}`}>{bookmarked ? <BookmarkCheck size={17} /> : <Bookmark size={17} />}{bookmarked ? "У закладках" : "Зберегти"}</button><button onClick={() => toggle(studied, setStudied, ticketId)} className={`button-secondary ${done ? "is-done" : ""}`}><Check size={17} />{done ? "Вивчено" : "Позначити вивченим"}</button></div>;
}
