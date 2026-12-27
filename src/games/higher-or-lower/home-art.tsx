import type { ReactNode } from "react";
import type { HomeType } from "./game";

/**
 * Homes in the style of the logo: red roofs, cream walls, lit windows and a
 * thick navy outline. Each is drawn upwards from its doorstep at 0,0.
 */

const navy = "#011c54";
const roof = "#ee2a22";
const roofDark = "#b3120f";
const wall = "#fdf8ee";
const shade = "#d9dbe6";
const lit = "#ffc90a";

function Window({ x, y, size = 44 }: { x: number; y: number; size?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={size} height={size} rx={6} fill={lit} />
      <path
        d={`M${x + size / 2} ${y}v${size}M${x} ${y + size / 2}h${size}`}
        stroke={wall}
        strokeWidth={6}
      />
    </g>
  );
}

function Door({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x} 0v-76q0-8 8-8h32q8 0 8 8v76z`} fill="#02398a" />
      <circle cx={x + 37} cy={-38} r={5} fill={lit} />
    </g>
  );
}

const art: Record<HomeType, { outline: string; details: ReactNode }> = {
  detached: {
    outline:
      "M-130 0V-140L-168 -132L0 -292L62 -234V-280H112V-186L168 -132L130 -140V0Z",
    details: (
      <>
        <path d="M62 -280h50v110h-50z" fill={roofDark} />
        <path d="M-130 0V-150L0 -272L130 -150V0Z" fill={wall} />
        <path d="M96 0V-180L130 -150V0Z" fill={shade} />
        <path
          d="M-156 -138L0 -278L156 -138"
          fill="none"
          stroke={roof}
          strokeWidth={34}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Window x={-28} y={-186} size={56} />
        <Window x={-104} y={-82} />
        <Window x={44} y={-82} />
        <Door x={-24} />
      </>
    ),
  },
  semi: {
    outline: "M-160 0V-160H-186L-130 -262H-26V-292H26V-262H130L186 -160H160V0Z",
    details: (
      <>
        <path d="M-26 -292h52v50h-52z" fill={roofDark} />
        <path d="M-160 0V-170H160V0Z" fill={wall} />
        <path d="M0 0V-170H12V0Z" fill={shade} />
        <path
          d="M-176 -162L-126 -252H126L176 -162Z"
          fill={roof}
          stroke={roof}
          strokeWidth={14}
          strokeLinejoin="round"
        />
        <Window x={-136} y={-138} />
        <Window x={-66} y={-138} />
        <Window x={34} y={-138} />
        <Window x={104} y={-138} />
        <Window x={-136} y={-70} />
        <Window x={92} y={-70} />
        <Door x={-62} />
        <Door x={18} />
      </>
    ),
  },
  terraced: {
    outline:
      "M-186 0V-196H-196V-256H-150V-284H-106V-256H-22V-284H22V-256H106V-284H150V-256H196V-196H186V0Z",
    details: (
      <>
        <path
          d="M-150 -284h44v40h-44zM-22 -284h44v40h-44zM106 -284h44v40h-44z"
          fill={roofDark}
        />
        <path d="M-186 0V-200H186V0Z" fill={wall} />
        <path d="M-62 0V-200H62V0Z" fill="#bfe3fb" />
        <path
          d="M-190 -198V-250H190V-198Z"
          fill={roof}
          stroke={roof}
          strokeWidth={12}
          strokeLinejoin="round"
        />
        {[-124, 0, 124].map((x) => (
          <g key={x}>
            <Window x={x - 48} y={-168} size={40} />
            <Window x={x + 8} y={-168} size={40} />
            <Window x={x - 50} y={-76} size={40} />
            <Door x={x + 2} />
          </g>
        ))}
      </>
    ),
  },
  flat: {
    outline: "M-112 0V-318H-124V-354H-60V-378H-8V-354H124V-318H112V0Z",
    details: (
      <>
        <path d="M-60 -378h52v40h-52z" fill={roofDark} />
        <path d="M-112 0V-326H112V0Z" fill={wall} />
        <path d="M84 0V-326H112V0Z" fill={shade} />
        <rect x={-124} y={-354} width={248} height={36} rx={10} fill={roof} />
        {[-300, -232, -164].map((y) =>
          [-92, -26, 40].map((x) => (
            <Window key={`${x}${y}`} x={x} y={y} size={40} />
          )),
        )}
        <Window x={-92} y={-72} size={40} />
        <Window x={40} y={-72} size={40} />
        <Door x={-28} />
      </>
    ),
  },
};

/** Room for the largest home and its outline, above and around the doorstep. */
export const homeArtBox = { width: 440, height: 415, above: 400 };

export function HomeArt({ type }: { type: HomeType }) {
  const { outline, details } = art[type];
  const { width, height, above } = homeArtBox;
  return (
    <svg
      viewBox={`${-width / 2} ${-above} ${width} ${height}`}
      className="block w-full"
    >
      <path
        d={outline}
        fill={navy}
        stroke={navy}
        strokeWidth={32}
        strokeLinejoin="round"
      />
      {details}
    </svg>
  );
}
