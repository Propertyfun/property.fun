import { createBestScore } from "../best-score";

export const { save: saveBestStreak, useBest: useBestStreak } =
  createBestScore("higher-or-lower:best");
