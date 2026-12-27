import { useState } from "react";

type CurrentScore = { label: string; value: string | number };

/**
 * A game's scores, at the top right. Leave out `current` before a game starts,
 * and `best` until there is one. Whatever turns up once a game is under way
 * slides in from the right.
 */
export function ScoreBoard({
  current,
  best,
}: {
  current?: CurrentScore;
  best?: string | number;
}) {
  if (!current && best === undefined) return null;
  return <Board current={current} best={best} />;
}

function Board({
  current,
  best,
}: {
  current?: CurrentScore;
  best?: string | number;
}) {
  // With no best score, the whole board arrives as the first game starts
  const [arriving] = useState(current !== undefined);

  return (
    <dl
      className={`flex rounded-2xl bg-navy px-4 py-1.5 text-button leading-tight font-medium ${
        arriving ? "animate-slide-in motion-reduce:animate-none" : ""
      }`}
    >
      {current && <Score {...current} arriving={!arriving} />}
      {best !== undefined && (
        <Score label="Best" value={best} arriving={current !== undefined} />
      )}
    </dl>
  );
}

function Score({
  label,
  value,
  arriving,
}: CurrentScore & { arriving: boolean }) {
  // Only as it first appears, not when something else changes later
  const [slides] = useState(arriving);

  return (
    <div
      className={`grid grid-cols-[1fr] whitespace-nowrap transition-[padding] duration-500 not-last:pr-4 *:min-w-0 *:overflow-hidden motion-reduce:animate-none motion-reduce:transition-none ${
        slides ? "animate-slide-open" : ""
      }`}
    >
      <dt>{label}</dt>
      <dd className="text-[1.25em] leading-none font-bold tabular-nums">
        {value}
      </dd>
    </div>
  );
}
