"use client";

import { useCallback, useEffect, useState } from "react";
import { applyRating, emptyMicroprepProgress, microprepProgressKey, migrateMicroprepProgress } from "@/lib/microprep-srs";
import type { MicroprepProgressStore, Rating } from "@/types/micropreparations";

function loadProgress(): MicroprepProgressStore {
  try {
    const raw = window.localStorage.getItem(microprepProgressKey);
    if (!raw) return emptyMicroprepProgress();
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return emptyMicroprepProgress();
    return migrateMicroprepProgress(parsed);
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
