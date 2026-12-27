import { questions, type Question, type Round } from "./questions";

/** What each question is worth, in pretend pounds. */
export const ladder = [
  100, 200, 300, 500, 1_000, 2_000, 4_000, 8_000, 16_000, 32_000, 64_000,
  125_000, 250_000, 500_000, 1_000_000,
];

/** Sums that can't be lost once they're reached. */
const safeSums = [1_000, 32_000];

export function isSafe(sum: number): boolean {
  return safeSums.includes(sum);
}

export type Lot = {
  question: string;
  answers: string[];
  /** Position of the right answer */
  right: number;
  fact: string;
  round: Round;
};

export const letters = ["A", "B", "C", "D"];

export const lifelines = ["fifty", "phone", "room"] as const;
export type Lifeline = (typeof lifelines)[number];

function roundOf(index: number): Round {
  if (index < 5) return "easy";
  if (index < 10) return "medium";
  return index < ladder.length - 1 ? "hard" : "final";
}

function shuffle<T>(items: readonly T[]): T[] {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function between(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

// Questions already asked since the page loaded, so playing again brings new ones
const asked = new Set<Question>();

function draw(round: Round): Question {
  let fresh = questions[round].filter((question) => !asked.has(question));
  if (!fresh.length) {
    fresh = questions[round];
    fresh.forEach((question) => asked.delete(question));
  }
  const question = shuffle(fresh)[0];
  asked.add(question);
  return question;
}

export function nextLot(index: number): Lot {
  const round = roundOf(index);
  const { question, answers, fact } = draw(round);
  const shuffled = shuffle(answers);
  return {
    question,
    answers: shuffled,
    right: shuffled.indexOf(answers[0]),
    fact,
    round,
  };
}

/** The money already won, before answering the question at `index`. */
export function wonBefore(index: number): number {
  return index > 0 ? ladder[index - 1] : 0;
}

/** What's left after a wrong answer to the question at `index`. */
export function safeBefore(index: number): number {
  return safeSums.findLast((sum) => sum <= wonBefore(index)) ?? 0;
}

function wrongAnswers({ answers, right }: Lot, removed: number[] = []) {
  return answers
    .map((_, i) => i)
    .filter((i) => i !== right && !removed.includes(i));
}

/** The two wrong answers that 50:50 takes away. */
export function fiftyFifty(lot: Lot): number[] {
  return shuffle(wrongAnswers(lot)).slice(0, 2);
}

/** The room knows the easy ones, and is less help as the questions get harder. */
const roomKnows: Record<Round, [min: number, max: number]> = {
  easy: [65, 90],
  medium: [42, 68],
  hard: [26, 50],
  final: [22, 44],
};

/** The percentage of the room that picks each answer. */
export function askRoom(lot: Lot, removed: number[]): number[] {
  const wrong = shuffle(wrongAnswers(lot, removed));
  let share = Math.round(between(...roomKnows[lot.round]));
  // With fewer answers left, some of those who were wrong now get it right
  if (removed.length) share += Math.round((100 - share) / 3);

  const votes = lot.answers.map(() => 0);
  votes[lot.right] = share;
  let left = 100 - share;
  wrong.forEach((answer, i) => {
    const last = i === wrong.length - 1;
    votes[answer] = last ? left : Math.round(left * between(0.3, 0.7));
    left -= votes[answer];
  });
  return votes;
}

/** How often the solicitor is right, and how sure they sound about it. */
const solicitor: Record<Round, { knows: number; says: string }> = {
  easy: { knows: 0.98, says: "Easy. It’s" },
  medium: { knows: 0.85, says: "I’m fairly sure it’s" },
  hard: { knows: 0.68, says: "I’d want to look it up, but I’d say" },
  final: { knows: 0.5, says: "Honestly, I’m guessing, but maybe" },
};

export function phoneSolicitor(lot: Lot, removed: number[]): string {
  const { knows, says } = solicitor[lot.round];
  const answer =
    Math.random() < knows ? lot.right : shuffle(wrongAnswers(lot, removed))[0];
  return `${says} ${letters[answer]}.`;
}

const pounds = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});

export function formatMoney(sum: number): string {
  // The top prize is written out, as on a game show
  return sum === 1_000_000 ? "£1 MILLION" : pounds.format(sum);
}
