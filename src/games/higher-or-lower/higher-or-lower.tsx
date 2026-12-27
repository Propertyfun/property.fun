"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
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
  dearerSide,
  nextHome,
  otherSide,
  pricesFrom,
  sideToReplace,
  type Home,
  type Side,
} from "./game";
import { HomeArt, homeArtBox } from "./home-art";

/** Homes grow out of the hill in a new game, and roll in after a right answer. */
type Arrival = "grow" | "growSecond" | "roll";

type Standing = Pick<Home, "type"> & { id: number | string; arrival: Arrival };

type Contender = Home &
  Standing & {
    /** Rounds in a row it has been the dearer home */
    wins: number;
  };

/** A home shrinking into the hill to make way for a new one. */
type Leaving = {
  home: Standing;
  side: Side;
  /** Its name and price as they last looked. The start screen has none. */
  label?: { home: Home; tone: string };
};

type Game = {
  /** Homes from the last round or game, on their way out */
  leaving: Leaving[];
  left: Contender;
  right: Contender;
  /** The side whose price is hidden */
  mystery: Side;
  streak: number;
  /** The best streak before this game, to tell when it's beaten */
  bestBefore: number;
  picked?: Side;
  /** The hidden price counts up before the result is given */
  phase: "picking" | "counting" | "right" | "wrong";
};

/** How long the answer shows before the next home arrives */
const revealTime = 1600;

const introHomes: Record<Side, Standing> = {
  left: { id: "intro-left", type: "detached", arrival: "grow" },
  right: { id: "intro-right", type: "flat", arrival: "growSecond" },
};

const sampleHome: Contender = {
  id: 0,
  place: "Leeds",
  region: "England",
  type: "flat",
  price: 100_000,
  arrival: "grow",
  wins: 0,
};
const sampleGame: Game = {
  leaving: [],
  left: sampleHome,
  right: sampleHome,
  mystery: "right",
  streak: 0,
  bestBefore: 0,
  phase: "picking",
};

export function HigherOrLower() {
  const [game, setGame] = useState<Game | null>(null);
  const best = useBestStreak();
  const { left, right } = game ?? introHomes;

  function start() {
    const known = firstHome();
    setGame({
      leaving: (["left", "right"] as const).map((side) => ({
        home: side === "left" ? left : right,
        side,
        label: game ? labelOf(game, side) : undefined,
      })),
      left: { ...known, arrival: "grow", wins: 0 },
      right: { ...nextHome(known, 0), arrival: "growSecond", wins: 0 },
      mystery: "right",
      streak: 0,
      bestBefore: best,
      phase: "picking",
    });
  }

  function pick(side: Side) {
    if (game?.phase !== "picking") return;
    const picked: Game = { ...game, picked: side, phase: "counting" };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showResult(picked);
    } else {
      setGame(picked);
    }
  }

  function showResult(game: Game) {
    if (game.picked === dearerSide(game)) {
      saveBestStreak(game.streak + 1);
      setGame({ ...game, streak: game.streak + 1, phase: "right" });
    } else {
      setGame({ ...game, phase: "wrong" });
    }
  }

  useEffect(() => {
    if (game?.phase !== "right") return;
    const timer = setTimeout(() => {
      const replaced = sideToReplace(game);
      const kept = otherSide[replaced];
      const stayed = kept === dearerSide(game);
      setGame({
        ...game,
        leaving: [
          {
            home: game[replaced],
            side: replaced,
            label: labelOf(game, replaced),
          },
        ],
        [kept]: { ...game[kept], wins: stayed ? game[kept].wins + 1 : 0 },
        [replaced]: {
          ...nextHome(game[kept], game.streak),
          arrival: "roll",
          wins: 0,
        },
        mystery: replaced,
        picked: undefined,
        phase: "picking",
      });
    }, revealTime);
    return () => clearTimeout(timer);
  }, [game]);

  // One list, with each side's old home just before its new one, so React keeps
  // the same element as a home leaves.
  const standing = (["left", "right"] as const).flatMap((side) => [
    ...(game?.leaving ?? [])
      .filter((leaving) => leaving.side === side)
      .map(({ home }) => ({ home, side, leaving: true })),
    { home: side === "left" ? left : right, side, leaving: false },
  ]);

  return (
    <main className="group/game relative flex min-h-svh flex-col items-center overflow-hidden px-2 pb-[max(1svh,env(safe-area-inset-bottom))] text-center">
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
              {standing.map((props) => (
                <StandingHome key={props.home.id} {...props} />
              ))}
            </Scene>
          </div>
        </div>
        {game ? (
          <>
            <h1 className="sr-only">Higher or Lower</h1>
            <Round
              game={game}
              onPick={pick}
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
                onPick={() => {}}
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

const doorstep = `50% ${percent(homeArtBox.above, homeArtBox.height)}`;

const motions = {
  roll: "animate-roll-in",
  grow: "animate-grow",
  // Just after the first, so they pop up one by one
  growSecond: "animate-grow [animation-delay:0.42s]",
  shrink: "animate-shrink",
};

/** Each home grows while the mouse is over its price. */
const hoverGrow: Record<Side, string> = {
  left: "[@media(hover:hover)]:group-has-[#left-price[aria-disabled=false]:hover]/game:scale-107",
  right:
    "[@media(hover:hover)]:group-has-[#right-price[aria-disabled=false]:hover]/game:scale-107",
};

function StandingHome({
  home,
  side,
  leaving,
}: {
  home: Standing;
  side: Side;
  leaving: boolean;
}) {
  const direction = side === "left" ? -1 : 1;
  const motion = leaving ? "shrink" : home.arrival;

  return (
    <div
      aria-hidden="true"
      className={`absolute will-change-transform ${leaving ? "motion-reduce:hidden" : ""}`}
      style={{
        ...homeBox,
        transformOrigin,
        transform: `rotate(${direction * 8.43}deg)`,
      }}
    >
      <div
        className={`motion-reduce:animate-none ${motions[motion]}`}
        style={
          {
            transformOrigin: motion === "roll" ? transformOrigin : doorstep,
            "--roll-from": `${direction * 17}deg`,
          } as CSSProperties
        }
      >
        <div
          className={`transition-[scale] duration-200 motion-reduce:transition-none ${hoverGrow[side]}`}
          style={{ transformOrigin: doorstep }}
        >
          <HomeArt type={home.type} />
        </div>
      </div>
    </div>
  );
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <div className="relative flex flex-col items-center gap-[clamp(8px,2.2svh,22px)] pt-[2svh]">
      <h1 className="text-board leading-[1.1] font-bold">Higher or Lower</h1>
      <p className="max-w-[30em] text-about leading-[1.4] font-medium text-balance">
        Guess which property costs more.
      </p>
      <button type="button" onClick={onStart} className={buttonClass}>
        Start game
      </button>
    </div>
  );
}

function Round({
  game,
  onPick,
  onCounted,
  onRestart,
}: {
  game: Game;
  onPick: (side: Side) => void;
  onCounted: () => void;
  onRestart: () => void;
}) {
  const { left, right, phase, streak, bestBefore } = game;
  const difference = formatPrice(Math.abs(left.price - right.price));

  return (
    <div className="relative pt-[1svh]">
      <div className="grid grid-cols-2 gap-3">
        <Choice side="left" game={game} onPick={onPick} onCounted={onCounted} />
        <Choice
          side="right"
          game={game}
          onPick={onPick}
          onCounted={onCounted}
        />
      </div>

      <div className="mt-[2svh] flex min-h-[calc(3.2em+64px)] flex-col items-center gap-[clamp(6px,1.6svh,16px)] text-about font-medium [@media(max-height:480px)]:min-h-[calc(1.4em+52px)]">
        <p
          aria-live="polite"
          className="w-max max-w-[calc(100vw-24px)] leading-[1.4] text-balance"
        >
          {phase === "right" && `Correct! It costs ${difference} more.`}
          {phase === "wrong" &&
            `Wrong, it costs ${difference} less. Your streak was ${streak}${
              streak > bestBefore ? ", a new best!" : "."
            }`}
        </p>
        {phase === "wrong" && (
          <button
            type="button"
            autoFocus
            onClick={onRestart}
            className={buttonClass}
          >
            Play again
          </button>
        )}
      </div>
    </div>
  );
}

/** The colour of a price: yellow, until it's picked and the answer is known. */
function toneOf({ picked, phase }: Game, side: Side): string {
  if (picked === side && phase === "right") return "bg-grass";
  if (picked === side && phase === "wrong") return "bg-roof";
  return "bg-sun text-navy";
}

function labelOf(game: Game, side: Side) {
  return { home: game[side], tone: toneOf(game, side) };
}

/** A home's name, and its price, which is the button that picks it. */
function Choice({
  side,
  game,
  onPick,
  onCounted,
}: {
  side: Side;
  game: Game;
  onPick: (side: Side) => void;
  onCounted: () => void;
}) {
  const { phase } = game;
  const home = game[side];
  const old = game.leaving.find((leaving) => leaving.side === side)?.label;
  const picking = phase === "picking";
  const answered = phase === "right" || phase === "wrong";

  let price: ReactNode = formatPrice(home.price);
  if (game.mystery === side && !answered) {
    price = picking ? "£?" : <CountUp to={home.price} onDone={onCounted} />;
  }

  return (
    <div className="flex flex-col items-center gap-[clamp(4px,1svh,10px)]">
      <div className="relative w-full">
        {old && (
          <div
            key={old.home.id}
            aria-hidden="true"
            className="absolute inset-0 animate-shrink motion-reduce:hidden"
          >
            <HomeName home={old.home} />
          </div>
        )}
        <div
          key={home.id}
          id={`${side}-home`}
          className="animate-fade-in motion-reduce:animate-none"
        >
          <HomeName home={home} />
        </div>
      </div>
      <button
        type="button"
        id={`${side}-price`}
        aria-describedby={`${side}-home`}
        // Not `disabled`, which would drop keyboard focus every round
        aria-disabled={!picking}
        onClick={() => onPick(side)}
        className="group relative rounded-xl text-[length:clamp(1.15rem,min(4svh,6.4vw),2.2rem)] leading-[1.1] font-bold tabular-nums focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {old && (
          <span
            key={old.home.id}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 w-max -translate-x-1/2 motion-reduce:hidden"
          >
            <span className="block animate-shrink">
              <PriceBoard tone={old.tone}>
                {formatPrice(old.home.price)}
              </PriceBoard>
            </span>
          </span>
        )}
        <span
          key={home.id}
          className="block animate-grow motion-reduce:animate-none"
        >
          <span className="block transition-[scale] duration-200 group-hover:group-aria-[disabled=false]:scale-107 group-active:group-aria-[disabled=false]:scale-95 motion-reduce:transition-none">
            <PriceBoard
              tone={toneOf(game, side)}
              bump={answered && game.picked === side}
            >
              {price}
            </PriceBoard>
          </span>
        </span>
      </button>
    </div>
  );
}

function HomeName({ home }: { home: Home }) {
  return (
    <div className="leading-[1.15]">
      <p className="flex h-[2lh] items-end justify-center text-[length:clamp(1.05rem,min(3svh,5vw),1.7rem)] font-bold text-balance">
        {/* The longest names need three lines on a phone, so they go smaller */}
        <span
          className={
            home.place.length > 24 ? "text-[0.72em] leading-[1.1]" : ""
          }
        >
          {home.place}
        </span>
      </p>
      <p className="flex justify-center text-[length:clamp(0.85rem,min(2.1svh,4vw),1.1rem)] font-medium whitespace-nowrap">
        {homeTypeNames[home.type]}, {home.region}
      </p>
    </div>
  );
}

function PriceBoard({
  tone,
  bump = false,
  children,
}: {
  tone: string;
  bump?: boolean;
  children: ReactNode;
}) {
  return (
    <span
      className={`block min-w-[6em] rounded-[0.4em] border-[0.13em] border-navy px-[0.6em] py-[0.3em] motion-reduce:animate-none [@media(max-height:480px)]:py-[0.22em] ${tone} ${bump ? "animate-bump" : ""}`}
    >
      {children}
    </span>
  );
}
