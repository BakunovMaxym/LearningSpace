"use client";

import { useCallback, useEffect, useState } from "react";
import { applyRating, emptyMicroprepProgress, microprepProgressKey } from "@/lib/microprep-srs";
import type { MicroprepProgressStore, Rating } from "@/types/micropreparations";

function loadProgress(): MicroprepProgressStore {
  try {
    const raw = window.localStorage.getItem(microprepProgressKey);
    if (!raw) return emptyMicroprepProgress();
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return emptyMicroprepProgress();
    const data = parsed as Partial<MicroprepProgressStore>;
    return data.version === 1 && data.cards && data.reviewLog ? { version: 1, cards: data.cards, reviewLog: data.reviewLog } : emptyMicroprepProgress();
  } catch { return emptyMicroprepProgress(); }
}

export function useMicroprepProgress() {
  const [store, setStore] = useState<MicroprepProgressStore>(emptyMicroprepProgress);
  const [ready, setReady] = useState(false);
  useEffect(() => { setStore(loadProgress()); setReady(true); }, []);
  useEffect(() => { if (ready) { try { window.localStorage.setItem(microprepProgressKey, JSON.stringify(store)); } catch { /* The session remains usable without storage. */ } } }, [ready, store]);
  const rate = useCallback((cardId: string, rating: Rating) => setStore((current) => applyRating(current, cardId, rating)), []);
  return { store, ready, rate };
}
