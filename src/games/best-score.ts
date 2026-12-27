import { useSyncExternalStore } from "react";

/** A game's best score, kept in the player's own browser under `key`. */
export function createBestScore(key: string) {
  const listeners = new Set<() => void>();
  // Also kept in memory, for browsers that block storage
  let current: number | null = null;

  function read(): number {
    if (current === null) {
      try {
        current = Number(localStorage.getItem(key)) || 0;
      } catch {
        current = 0;
      }
    }
    return current;
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }

  function save(score: number) {
    if (score <= read()) return;
    current = score;
    try {
      localStorage.setItem(key, String(score));
    } catch {}
    listeners.forEach((listener) => listener());
  }

  function useBest(): number {
    return useSyncExternalStore(subscribe, read, () => 0);
  }

  return { save, useBest };
}
