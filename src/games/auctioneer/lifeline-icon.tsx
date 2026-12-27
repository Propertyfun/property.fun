import type { ReactNode } from "react";
import type { Lifeline } from "./game";

/** Three people, with the middle one in front. The outlines keep them apart. */
function Person({ x, y }: { x: number; y: number }) {
  return (
    <g stroke="#011c54" strokeWidth={3}>
      <path d={`M${x - 14} 48V${y + 21}q0 -10 10 -10h8q10 0 10 10V48Z`} />
      <circle cx={x} cy={y} r={8.5} />
    </g>
  );
}

const icons: Record<Lifeline, ReactNode> = {
  fifty: (
    <text x={40} y={32} fontSize={23} fontWeight={700} textAnchor="middle">
      50:50
    </text>
  ),
  phone: (
    <>
      <path
        d="M33 38l-4 -5l-2 6l-4 -6l-2 6l-4 -6l-2 5l-5 -6"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        transform="translate(45 24) rotate(-52)"
        d="M-21 -2Q-21 -10 -11 -10H11Q21 -10 21 -2V5Q21 8 18 8H11Q8 8 8 5V1Q8 -1 5 -1H-5Q-8 -1 -8 1V5Q-8 8 -11 8H-18Q-21 8 -21 5Z"
      />
    </>
  ),
  room: (
    <>
      <Person x={22} y={16} />
      <Person x={58} y={16} />
      <Person x={40} y={20} />
    </>
  ),
};

export function LifelineIcon({
  lifeline,
  used,
}: {
  lifeline: Lifeline;
  used: boolean;
}) {
  return (
    <svg viewBox="0 0 80 48" aria-hidden="true" className="block size-full">
      <g fill="currentColor" opacity={used ? 0.45 : 1}>
        {icons[lifeline]}
      </g>
      {used && (
        <path
          d="M20 8L60 40M60 8L20 40"
          stroke="#ee2a22"
          strokeWidth={6}
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
