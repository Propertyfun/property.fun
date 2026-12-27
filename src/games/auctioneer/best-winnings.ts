import { createBestScore } from "../best-score";

export const { save: saveBestWinnings, useBest: useBestWinnings } =
  createBestScore("auctioneer:best");
