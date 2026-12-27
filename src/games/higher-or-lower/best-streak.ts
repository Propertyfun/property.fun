import { useSyncExternalStore } from "react";

const key = "higher-or-lower:best";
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

export function saveBestStreak(streak: number) {
  if (streak <= read()) return;
  current = streak;
  try {
    localStorage.setItem(key, String(streak));
  } catch {}
  listeners.forEach((listener) => listener());
}

export function useBestStreak(): number {
  return useSyncExternalStore(subscribe, read, () => 0);
}
