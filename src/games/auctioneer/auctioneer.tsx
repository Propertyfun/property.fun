"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import logo from "@/assets/logo.webp";
import { buttonClass } from "@/components/button";
import { FooterLinks } from "@/components/footer-links";
import { Scene } from "@/components/scene";
import { site } from "@/config";
import { AuctioneerArt, auctioneerBox, type Gavel } from "./auctioneer-art";
import { saveBestWinnings, useBestWinnings } from "./best-winnings";
import {
  askRoom,
  fiftyFifty,
  formatMoney,
  isSafe,
  ladder,
  letters,
  lifelines,
  nextLot,
  phoneSolicitor,
  safeBefore,
  wonBefore,
  type Lifeline,
  type Lot,
} from "./game";
import { LifelineIcon } from "./lifeline-icon";

type Game = {
  /** Position on the ladder, from 0 */
  index: number;
  lot: Lot;
  /** The answer chosen, or "leave" to take the money */
  picked?: number | "leave";
  /**
   * Picking an answer has to be confirmed. The bidding is then called, going
   * once and going twice, before the result.
   */
  phase: "picking" | "once" | "twice" | "right" | "wrong" | "left";
  used: Lifeline[];
  /** What the lifelines have shown for this question */
  removed: number[];
  votes?: number[];
  advice?: string;
  /** The best winnings before this game, to tell when they're beaten */
  bestBefore: number;
};

/** How long each of "going once" and "going twice" lasts */
const goingTime = 1000;

const lifelineNames: Record<Lifeline, string> = {
  fifty: "Fifty-fifty",
  room: "Ask the room",
  phone: "Phone a solicitor",
};

export function Auctioneer() {
  const [game, setGame] = useState<Game | null>(null);
  const best = useBestWinnings();

  function start() {
    setGame({
      index: 0,
      lot: nextLot(0),
      phase: "picking",
      used: [],
      removed: [],
      bestBefore: best,
    });
  }

  function confirm() {
    if (game?.phase !== "picking" || game.picked === undefined) return;
    if (game.picked === "leave") {
      saveBestWinnings(wonBefore(game.index));
      setGame({ ...game, phase: "left" });
    } else if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showResult(game);
    } else {
      setGame({ ...game, phase: "once" });
    }
  }

  function showResult(game: Game) {
    const right = game.picked === game.lot.right;
    // Money only counts once it can't be lost, or the player leaves with it
    const kept =
      right && (isSafe(ladder[game.index]) || isLast(game))
        ? ladder[game.index]
        : safeBefore(game.index);
    saveBestWinnings(kept);
    setGame({ ...game, phase: right ? "right" : "wrong" });
  }

  function next() {
    if (!game) return;
    const index = game.index + 1;
    setGame({
      index,
      lot: nextLot(index),
      phase: "picking",
      used: game.used,
      removed: [],
      bestBefore: game.bestBefore,
    });
  }

  function playLifeline(lifeline: Lifeline) {
    if (game?.phase !== "picking" || game.used.includes(lifeline)) return;
    const { lot, removed } = game;
    const used = [...game.used, lifeline];
    if (lifeline === "fifty") {
      setGame({ ...game, used, removed: fiftyFifty(lot) });
    } else if (lifeline === "room") {
      setGame({ ...game, used, votes: askRoom(lot, removed) });
    } else {
      setGame({ ...game, used, advice: phoneSolicitor(lot, removed) });
    }
  }

  useEffect(() => {
    if (game?.phase !== "once" && game?.phase !== "twice") return;
    const timer = setTimeout(() => {
      if (game.phase === "once") setGame({ ...game, phase: "twice" });
      else showResult(game);
    }, goingTime);
    return () => clearTimeout(timer);
  }, [game]);

  let gavel: Gavel = "ready";
  if (game && isGoing(game)) gavel = "going";
  if (game && isOver(game)) gavel = "down";
  if (game?.phase === "right") gavel = "down";

  return (
    <main className="relative flex min-h-svh flex-col items-center overflow-hidden px-3 pb-[max(1svh,env(safe-area-inset-bottom))] text-center">
      <header className="absolute top-0 z-10 flex w-[calc(100%-1rem)] max-w-5xl items-center justify-between px-2 pt-[1.5svh]">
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
          <Score
            label={game && isOver(game) ? "You won" : "Playing for"}
            value={formatMoney(
              game
                ? isOver(game)
                  ? moneyHeld(game)
                  : ladder[game.index]
                : ladder[0],
            )}
          />
          <Score label="Best" value={formatMoney(best)} />
        </dl>
      </header>

      <div
        className={`relative mt-[calc(var(--middle)-var(--scene)*0.235)] aspect-[1254/560] w-(--scene) flex-none ${sceneSize}`}
      >
        <div className="absolute inset-x-0 top-0 aspect-[1254/1045]">
          <Scene>
            <Saleroom gavel={gavel} lot={game ? game.index + 1 : undefined} />
          </Scene>
        </div>
      </div>

      <div className="relative w-full max-w-[820px]">
        {game ? (
          <>
            <h1 className="sr-only">Who Wants to Be an Auctioneer?</h1>
            <Pips step={ladderStep(game)} />
            <Question
              key={game.lot.question}
              game={game}
              onPick={(picked) => {
                if (game.phase === "picking") setGame({ ...game, picked });
              }}
            />
            <Controls
              game={game}
              onLifeline={playLifeline}
              onLeave={() => setGame({ ...game, picked: "leave" })}
              onCancel={() => setGame({ ...game, picked: undefined })}
              onConfirm={confirm}
              onNext={next}
              onRestart={start}
            />
          </>
        ) : (
          <Intro onStart={start} />
        )}
      </div>
      {game && <Ladder step={ladderStep(game)} />}

      <footer className="relative mt-auto pt-2 text-[0.7rem] leading-snug">
        <p>
          The law is for England and Wales unless a question says otherwise.
          Just for fun, not legal advice.
        </p>
        <FooterLinks className="pt-1 font-medium" />
      </footer>
    </main>
  );
}

/**
 * Puts the hill at the same size and height as in Higher or Lower, so it stays
 * put from one game to the next. There, the scene is centred with the game's
 * controls, which works out as these heights for the middle of the scene.
 */
const sceneSize =
  "[--scene:min(100vw-16px,86svh,900px)] [--middle:min(51.4svh-133px,41svh-45px)] sm:[--middle:max(41.1svh-60px,48.5svh-126px)] [@media(max-height:480px)]:[--middle:calc(var(--scene)*0.235)]";

function isLast(game: Game): boolean {
  return game.index === ladder.length - 1;
}

function isGoing({ phase }: Game): boolean {
  return phase === "once" || phase === "twice";
}

function isOver(game: Game): boolean {
  const { phase } = game;
  return (
    phase === "wrong" || phase === "left" || (phase === "right" && isLast(game))
  );
}

/** The money held once a question is settled, by winning, losing or leaving. */
function moneyHeld({ phase, index }: Game): number {
  if (phase === "left") return wonBefore(index);
  if (phase === "wrong") return safeBefore(index);
  return ladder[index];
}

/**
 * The step to mark on the ladder: the one being played for, or once the game is
 * over, the one the player finished with. It's -1 if they won nothing.
 */
function ladderStep(game: Game): number {
  return isOver(game) ? ladder.indexOf(moneyHeld(game)) : game.index;
}

function Score({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd className="text-[1.25em] leading-none font-bold tabular-nums">
        {value}
      </dd>
    </div>
  );
}

/** Where the auctioneer stands, as percentages of the scene. The hill hides the foot of the rostrum. */
const auctioneerStyle = {
  left: `${((627 - auctioneerBox.width / 2) / 1254) * 100}%`,
  top: `${((594 - auctioneerBox.above - 100) / 1045) * 100}%`,
  width: `${(auctioneerBox.width / 1254) * 100}%`,
  // Grows out of the hill from the foot of the rostrum
  transformOrigin: `50% ${(auctioneerBox.above / auctioneerBox.height) * 100}%`,
};

function Saleroom({ gavel, lot }: { gavel: Gavel; lot?: number }) {
  return (
    <div
      aria-hidden="true"
      className="absolute animate-grow will-change-transform motion-reduce:animate-none"
      style={auctioneerStyle}
    >
      <AuctioneerArt gavel={gavel} lot={lot} />
    </div>
  );
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col items-center gap-[clamp(8px,2.2svh,22px)] pt-[2svh]">
      <h1 className="text-board leading-[1.1] font-bold text-balance">
        Who Wants to Be an Auctioneer?
      </h1>
      <p className="max-w-[30em] text-about leading-[1.4] font-medium text-balance">
        Answer 15 auction questions to win a pretend million. You have three
        lifelines, and one wrong answer ends the game.
      </p>
      <button type="button" onClick={onStart} className={buttonClass}>
        Start game
      </button>
    </div>
  );
}

/** Progress along the ladder, for screens with no room to show all of it. */
function Pips({ step }: { step: number }) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto mb-1.5 flex h-4 max-w-[420px] items-center gap-1 rounded-full bg-navy px-2 xl:hidden"
    >
      {ladder.map((sum, i) => (
        <span
          key={sum}
          className={`flex-1 rounded-full ${isSafe(sum) ? "h-2.5" : "h-1"} ${
            i < step ? "bg-sun" : i === step ? "bg-white" : "bg-white/30"
          }`}
        />
      ))}
    </div>
  );
}

function Ladder({ step }: { step: number }) {
  return (
    <ol
      aria-label="Prizes"
      reversed
      className="absolute top-1/2 right-[max(12px,calc(50vw-640px))] hidden w-[190px] -translate-y-1/2 flex-col rounded-2xl border-4 border-navy bg-navy/85 p-2 text-[clamp(0.8rem,2svh,1.05rem)] leading-[1.55] font-semibold tabular-nums xl:flex"
    >
      {ladder
        .map((sum, i) => (
          <li
            key={sum}
            aria-current={i === step ? "step" : undefined}
            className={`flex justify-between rounded-lg px-2.5 ${
              i === step
                ? "bg-sun text-navy"
                : isSafe(sum) || i === ladder.length - 1
                  ? "text-white"
                  : "text-[#8fc4ff]"
            }`}
          >
            <span>{i + 1}</span>
            <span>
              {formatMoney(sum)}
              {isSafe(sum) && <span className="sr-only"> (safe)</span>}
            </span>
          </li>
        ))
        .reverse()}
    </ol>
  );
}

function Question({
  game,
  onPick,
}: {
  game: Game;
  onPick: (answer: number) => void;
}) {
  const { lot, index, phase, picked, removed, votes } = game;
  const answered = phase === "right" || phase === "wrong" || phase === "left";

  return (
    <div className="animate-pop motion-reduce:animate-none">
      <h2
        tabIndex={-1}
        // Mounted afresh for each question, so this reads it out
        ref={focusOnMount}
        className="flex min-h-[calc(2lh+1.1em)] items-center justify-center rounded-2xl border-4 border-navy bg-white px-4 py-[0.4em] text-[length:clamp(1.05rem,min(2.8svh,4.8vw),1.5rem)] leading-[1.25] font-semibold text-balance text-navy outline-none"
      >
        <span>
          <span className="sr-only">Lot {index + 1}. </span>
          {lot.question}
        </span>
      </h2>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {lot.answers.map((answer, i) => {
          const gone = removed.includes(i);
          const isRight = answered && i === lot.right;
          let tone = "bg-navy text-white";
          if (picked === i) tone = "bg-sun text-navy";
          if (picked === i && phase === "wrong") tone = "bg-roof text-white";
          if (isRight) tone = "bg-grass text-white";
          const locked = phase !== "picking" || gone;

          return (
            <button
              key={answer}
              type="button"
              aria-pressed={picked === i}
              // Not `disabled`, which would drop keyboard focus
              aria-disabled={locked}
              onClick={() => {
                if (!locked) onPick(i);
              }}
              className={`relative flex min-h-[clamp(44px,7.4svh,60px)] sm:min-h-[clamp(44px,6.4svh,60px)] items-center gap-2 overflow-hidden rounded-2xl border-4 px-2.5 py-1 text-left text-[0.95rem] sm:gap-3 sm:px-4 sm:text-[length:clamp(1rem,2.3svh,1.2rem)] leading-tight font-semibold transition-[background-color,border-color,opacity] focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none ${tone} ${
                isRight ? "animate-bump motion-reduce:animate-none" : ""
              } ${
                locked
                  ? "cursor-default border-navy"
                  : "border-navy hover:border-sun"
              } ${gone ? "opacity-35" : ""}`}
            >
              {votes && !gone && (
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 bg-white/20"
                  style={{ width: `${votes[i]}%` }}
                />
              )}
              <span
                className={`relative ${tone.includes("bg-navy") ? "text-sun" : ""}`}
              >
                {letters[i]}
                {/* Under the letter on phones, where there's no room beside */}
                {votes && !gone && (
                  <span className="block text-[0.8rem] text-white tabular-nums sm:hidden">
                    {votes[i]}%
                  </span>
                )}
              </span>
              <span className={`relative flex-1 ${gone ? "line-through" : ""}`}>
                {answer}
              </span>
              {isRight && <span className="sr-only">Right answer</span>}
              {votes && !gone && (
                <span className="relative tabular-nums max-sm:hidden">
                  {votes[i]}%
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function focusOnMount(element: HTMLElement | null) {
  element?.focus({ preventScroll: true });
}

/** Everything under the answers: lifelines, confirming, and the result. */
function Controls({
  game,
  onLifeline,
  onLeave,
  onCancel,
  onConfirm,
  onNext,
  onRestart,
}: {
  game: Game;
  onLifeline: (lifeline: Lifeline) => void;
  onLeave: () => void;
  onCancel: () => void;
  onConfirm: () => void;
  onNext: () => void;
  onRestart: () => void;
}) {
  const { index, lot, phase, picked, used, advice, bestBefore } = game;
  const won = wonBefore(index);

  let message: ReactNode = null;
  let actions: ReactNode = null;

  if (phase === "picking" && picked === undefined) {
    if (advice) message = `Your solicitor says: “${advice}”`;
    else if (game.votes) message = "The room has voted.";
    actions = (
      <>
        {lifelines.map((lifeline) => (
          <button
            key={lifeline}
            type="button"
            aria-disabled={used.includes(lifeline)}
            onClick={() => onLifeline(lifeline)}
            className="group flex flex-col items-center gap-0.5 rounded-xl px-1 text-[0.85rem] leading-tight font-semibold focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-px aria-disabled:cursor-default sm:px-2 sm:text-base"
          >
            <span className="block h-12 w-[4.5rem] overflow-hidden rounded-[50%] border-[3px] border-[#8fc4ff] bg-navy transition-colors group-hover:group-aria-[disabled=false]:border-sun group-aria-disabled:border-[#8fc4ff]/50 motion-reduce:transition-none sm:h-14 sm:w-[5.5rem]">
              <LifelineIcon
                lifeline={lifeline}
                used={used.includes(lifeline)}
              />
            </span>
            <span className="group-aria-disabled:line-through group-aria-disabled:opacity-60">
              {lifelineNames[lifeline]}
            </span>
          </button>
        ))}
        {won > 0 && (
          <button
            key="leave"
            type="button"
            onClick={onLeave}
            className={`${smallButton} bg-roof text-white`}
          >
            Take {formatMoney(won)}
          </button>
        )}
      </>
    );
  } else if (phase === "picking") {
    const leaving = picked === "leave";
    message = leaving
      ? `Leave the auction with ${formatMoney(won)}?`
      : `${letters[picked as number]}. Is that your final answer?`;
    actions = (
      <>
        <button
          key={`confirm-${picked}`}
          type="button"
          autoFocus
          onClick={onConfirm}
          className={buttonClass}
        >
          {leaving ? "Take the money" : "Final answer"}
        </button>
        <button
          key="cancel"
          type="button"
          onClick={onCancel}
          className={`${smallButton} bg-white text-navy`}
        >
          {leaving ? "Keep playing" : "Go back"}
        </button>
      </>
    );
  } else if (isGoing(game)) {
    message = (
      <span
        key={phase}
        className="block animate-pop text-board leading-[1.2] font-bold"
      >
        {phase === "once" ? "Going once…" : "Going twice…"}
      </span>
    );
  } else {
    const kept = moneyHeld(game);
    const record = isOver(game) && kept > bestBefore ? " A new best!" : "";
    let result = `Sold! You’re up to ${formatMoney(kept)}.`;
    if (phase === "right" && isSafe(kept)) {
      result = `Sold! ${formatMoney(kept)} is yours, whatever happens next.`;
    }
    if (phase === "right" && isLast(game)) {
      result = `Sold! You’ve won the pretend ${formatMoney(kept)}!`;
    }
    if (phase === "wrong") {
      result = `No sale. It was ${letters[lot.right]}. You leave with ${formatMoney(kept)}.`;
    }
    if (phase === "left") {
      result = `You leave with ${formatMoney(kept)}. The answer was ${letters[lot.right]}.`;
    }
    message = (
      <>
        <strong className="block text-[1.15em] font-bold">
          {result}
          {record}
        </strong>{" "}
        {lot.fact}
      </>
    );
    actions = (
      <button
        key="continue"
        type="button"
        autoFocus
        onClick={isOver(game) ? onRestart : onNext}
        className={buttonClass}
      >
        {isOver(game) ? "Play again" : "Next lot"}
      </button>
    );
  }

  return (
    <div className="mt-[1.2svh] flex min-h-[9rem] flex-col items-center gap-[clamp(6px,1.4svh,14px)] sm:min-h-[7rem]">
      <div
        aria-live="polite"
        className="text-[length:clamp(1rem,2.3svh,1.2rem)] leading-[1.35] font-medium text-balance empty:hidden"
      >
        {message}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {actions}
      </div>
    </div>
  );
}

const smallButton =
  "min-h-11 rounded-full border-4 border-navy px-[0.9em] text-[length:clamp(0.9rem,2.1svh,1.1rem)] font-semibold transition focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-px motion-reduce:transition-none";
