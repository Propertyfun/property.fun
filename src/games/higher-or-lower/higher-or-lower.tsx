"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import logo from "@/assets/logo.webp";
import { buttonClass } from "@/components/button";
import { DataCredit } from "@/components/data-credit";
import { FooterLinks } from "@/components/footer-links";
import { Scene } from "@/components/scene";
import { site } from "@/config";
import { saveBestStreak, useBestStreak } from "./best-streak";
import { CountUp } from "./count-up";
import {
  firstHome,
  formatPrice,
  homeTypeNames,
  isCorrect,
  nextHome,
  pricesFrom,
  type Guess,
  type Home,
  type HomeType,
} from "./game";
import { HomeArt, homeArtBox } from "./home-art";

type Standing = Pick<Home, "type"> & { id: number | string };

type Game = {
  /** Homes from the last round, on their way out */
  leaving: Standing[];
  known: Home;
  mystery: Home;
  streak: number;
  /** The best streak before this game, to tell when it's beaten */
  bestBefore: number;
  guess?: Guess;
  /** The price counts up before the result is given */
  phase: "guessing" | "counting" | "right" | "wrong";
};

/** How long the answer shows before the next home arrives */
const revealTime = 1600;

const introHomes: Standing[] = [
  { id: "intro-left", type: "detached" },
  { id: "intro-right", type: "flat" },
];

const sampleHome: Home = {
  id: 0,
  place: "Leeds",
  region: "England",
  type: "flat",
  price: 100_000,
};
const sampleGame: Game = {
  leaving: [],
  known: sampleHome,
  mystery: { ...sampleHome, id: -1 },
  streak: 0,
  bestBefore: 0,
  phase: "guessing",
};

export function HigherOrLower() {
  const [game, setGame] = useState<Game | null>(null);
  const best = useBestStreak();

  function start() {
    const known = firstHome();
    setGame({
      leaving: game ? [game.known, game.mystery] : introHomes,
      known,
      mystery: nextHome(known, 0),
      streak: 0,
      bestBefore: best,
      phase: "guessing",
    });
  }

  function guess(choice: Guess) {
    if (game?.phase !== "guessing") return;
    const guessed: Game = { ...game, guess: choice, phase: "counting" };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showResult(guessed);
    } else {
      setGame(guessed);
    }
  }

  function showResult(guessed: Game) {
    const { known, mystery, guess, streak } = guessed;
    if (guess && isCorrect(known, mystery, guess)) {
      saveBestStreak(streak + 1);
      setGame({ ...guessed, streak: streak + 1, phase: "right" });
    } else {
      setGame({ ...guessed, phase: "wrong" });
    }
  }

  useEffect(() => {
    if (game?.phase !== "right") return;
    const timer = setTimeout(() => {
      setGame({
        ...game,
        leaving: [game.known],
        known: game.mystery,
        mystery: nextHome(game.mystery, game.streak),
        phase: "guessing",
      });
    }, revealTime);
    return () => clearTimeout(timer);
  }, [game]);

  const [left, right] = game ? [game.known, game.mystery] : introHomes;
  const standing: { home: Standing; spot: Spot }[] = [
    ...(game?.leaving ?? []).map((home) => ({ home, spot: "gone" as const })),
    { home: left, spot: "left" },
    { home: right, spot: "right" },
  ];

  return (
    <main className="relative flex min-h-svh flex-col items-center overflow-hidden px-2 pb-[max(1svh,env(safe-area-inset-bottom))] text-center">
      <header className="relative z-10 flex w-full max-w-5xl items-center justify-between px-2 pt-[1.5svh] [@media(max-height:480px)]:absolute">
        <Link
          href="/"
          className="rounded-lg focus-visible:outline-4 focus-visible:outline-white"
        >
          <Image
            src={logo}
            alt={`${site.name} home`}
            preload
            className="h-[clamp(44px,10svh,88px)] w-auto"
          />
        </Link>
        <dl className="flex gap-4 rounded-2xl bg-navy px-4 py-1.5 text-button leading-tight font-medium">
          <Score label="Streak" value={game?.streak ?? 0} />
          <Score label="Best" value={best} />
        </dl>
      </header>

      <div className="flex w-[min(100vw-16px,86svh,900px)] flex-1 flex-col justify-center">
        <div className="relative aspect-[1254/590]">
          <div className="absolute inset-x-0 top-0 aspect-[1254/1045]">
            <Scene>
              {standing.map(({ home, spot }) => (
                <StandingHome key={home.id} type={home.type} spot={spot} />
              ))}
            </Scene>
          </div>
        </div>
        {game ? (
          <>
            <h1 className="sr-only">Higher or Lower</h1>
            <Round
              game={game}
              onGuess={guess}
              onCounted={() => showResult(game)}
              onRestart={start}
            />
          </>
        ) : (
          <div className="grid *:[grid-area:1/1]">
            {/* Holds the game's space, so the hill stays put when it starts */}
            <div inert className="invisible">
              <Round
                game={sampleGame}
                onGuess={() => {}}
                onCounted={() => {}}
                onRestart={() => {}}
              />
            </div>
            <Intro onStart={start} />
          </div>
        )}
      </div>

      <footer className="relative text-[0.7rem] leading-snug">
        <p className="max-w-[60em] [@media(max-height:480px)]:max-w-none">
          Average prices for {pricesFrom}, from the UK House Price Index.{" "}
          <DataCredit />
        </p>
        <FooterLinks className="pt-1 font-medium" />
      </footer>
    </main>
  );
}

function Score({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd className="text-[1.35em] leading-none font-bold tabular-nums">
        {value}
      </dd>
    </div>
  );
}

/**
 * The brow of the hill is close to an arc of a large circle, so homes are placed
 * by turning them around its centre. They follow the slope as they move.
 *
 * Measured in the scene's units, then turned into percentages of its size.
 */
const hill = { x: 627, top: 574, radius: 2143 };
const scale = 1.15;
const box = {
  width: homeArtBox.width * scale,
  height: homeArtBox.height * scale,
  // Set slightly into the grass, so the whole base touches the curve
  top: hill.top + 14 - homeArtBox.above * scale,
};
const percent = (part: number, whole: number) =>
  `${((part / whole) * 100).toFixed(3)}%`;

const homeBox = {
  left: percent(hill.x - box.width / 2, 1254),
  top: percent(box.top - 100, 1045),
  width: percent(box.width, 1254),
};
const transformOrigin = `50% ${percent(hill.top + hill.radius - box.top, box.height)}`;

const spots = {
  gone: { transform: "rotate(-25deg)", opacity: 0 },
  left: { transform: "rotate(-8.43deg)", opacity: 1 },
  right: { transform: "rotate(8.43deg)", opacity: 1 },
};
type Spot = keyof typeof spots;

function StandingHome({ type, spot }: { type: HomeType; spot: Spot }) {
  return (
    <div
      aria-hidden="true"
      className="absolute transition-[transform,opacity] duration-800 ease-in-out will-change-[transform,opacity] motion-reduce:transition-none"
      style={{ ...homeBox, transformOrigin, ...spots[spot] }}
    >
      <div
        className="animate-roll-in motion-reduce:animate-none"
        style={{ transformOrigin }}
      >
        <HomeArt type={type} />
      </div>
    </div>
  );
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <div className="relative flex flex-col items-center gap-[clamp(8px,2.2svh,22px)] pt-[2svh]">
      <h1 className="text-board leading-[1.1] font-bold">Higher or Lower</h1>
      <p className="max-w-[30em] text-about leading-[1.4] font-medium text-balance">
        Guess whether the next home costs more or less than the last. One wrong
        answer ends your streak.
      </p>
      <button type="button" onClick={onStart} className={buttonClass}>
        Start game
      </button>
    </div>
  );
}

const mysteryTones: Record<Game["phase"], string> = {
  guessing: "bg-sun text-navy",
  counting: "bg-sun text-navy",
  right: "animate-bump bg-grass",
  wrong: "animate-bump bg-roof",
};

function Round({
  game,
  onGuess,
  onCounted,
  onRestart,
}: {
  game: Game;
  onGuess: (guess: Guess) => void;
  onCounted: () => void;
  onRestart: () => void;
}) {
  const { known, mystery, phase, streak, bestBefore } = game;
  const guessing = phase === "guessing";
  const difference = formatPrice(Math.abs(mystery.price - known.price));
  const direction = mystery.price > known.price ? "more" : "less";

  return (
    <div className="relative pt-[1svh]">
      <div className="grid grid-cols-2 gap-3">
        <Details
          key={known.id}
          home={known}
          price={formatPrice(known.price)}
          arrival="animate-slide-over"
        />
        <Details
          key={mystery.id}
          arrival="animate-fade-in"
          home={mystery}
          price={
            guessing ? (
              "£?"
            ) : phase === "counting" ? (
              <CountUp to={mystery.price} onDone={onCounted} />
            ) : (
              formatPrice(mystery.price)
            )
          }
          tone={mysteryTones[phase]}
        />
      </div>

      <div className="mt-[2svh] flex min-h-[calc(3.2em+64px)] [@media(max-height:480px)]:min-h-0 flex-col items-center gap-[clamp(6px,1.6svh,16px)] text-about font-medium">
        <p
          aria-live="polite"
          className="w-max max-w-[calc(100vw-24px)] leading-[1.4] text-balance"
        >
          {guessing && (
            <>
              <span className="sr-only">
                {mystery.place}, {homeTypeNames[mystery.type]}.{" "}
              </span>
              Is it higher or lower?
            </>
          )}
          {phase === "counting" && `You said ${game.guess}…`}
          {phase === "right" && `Correct! It costs ${difference} ${direction}.`}
          {phase === "wrong" &&
            `Wrong, it costs ${difference} ${direction}. Your streak was ${streak}${
              streak > bestBefore ? ", a new best!" : "."
            }`}
        </p>
        {phase === "wrong" ? (
          <button
            key="again"
            type="button"
            autoFocus
            onClick={onRestart}
            className={buttonClass}
          >
            Play again
          </button>
        ) : (
          <div className="flex gap-3">
            {(["higher", "lower"] as const).map((choice) => (
              <button
                key={choice}
                type="button"
                // Not `disabled`, which would drop keyboard focus every round
                aria-disabled={!guessing}
                onClick={() => onGuess(choice)}
                className={`${buttonClass} aria-disabled:opacity-60`}
              >
                <Arrow down={choice === "lower"} />
                {choice === "higher" ? "Higher" : "Lower"}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Details({
  home,
  price,
  tone = "bg-white text-navy",
  arrival,
}: {
  home: Home;
  price: ReactNode;
  tone?: string;
  /** Animation for when these details first appear */
  arrival: string;
}) {
  return (
    <div
      className={`flex flex-col items-center gap-[clamp(4px,1svh,10px)] motion-reduce:animate-none ${arrival}`}
    >
      <div className="flex-1 leading-[1.15]">
        <p className="text-[length:clamp(1.05rem,min(3svh,5vw),1.7rem)] font-bold text-balance flex h-[2lh] items-end justify-center">
          {/* The longest names need three lines on a phone, so they go smaller */}
          <span
            className={
              home.place.length > 24 ? "text-[0.72em] leading-[1.1]" : ""
            }
          >
            {home.place}
          </span>
        </p>
        <p className="text-[length:clamp(0.85rem,min(2.1svh,4vw),1.1rem)] font-medium whitespace-nowrap">
          {homeTypeNames[home.type]}, {home.region}
        </p>
      </div>
      <p
        className={`motion-reduce:animate-none rounded-[0.4em] border-[0.13em] border-navy px-[0.6em] py-[0.2em] text-[length:clamp(1.15rem,min(4svh,6.4vw),2.2rem)] leading-[1.1] font-bold tabular-nums ${tone}`}
      >
        {price}
      </p>
    </div>
  );
}

function Arrow({ down }: { down: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`size-[0.9em] ${down ? "rotate-180" : ""}`}
    >
      <path
        d="M10 4 17 15H3Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
