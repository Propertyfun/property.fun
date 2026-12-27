/**
 * The auctioneer at their rostrum, in the style of the logo. Drawn upwards from
 * the foot of the rostrum at 0,0. The arm is a separate element so it can move
 * without redrawing the rest.
 */

const navy = "#011c54";
const roof = "#ee2a22";
const roofDark = "#b3120f";
const wall = "#fdf8ee";
const lit = "#ffc90a";
const suit = "#0a4fb8";
const skin = "#f3b98c";

/** Room for the raised gavel, and for it to swing down to the right. */
export const auctioneerBox = { width: 460, height: 450, above: 430 };
const viewBox = `${-auctioneerBox.width / 2} ${-auctioneerBox.above} ${auctioneerBox.width} ${auctioneerBox.height}`;

const shoulder = { x: 66, y: -248 };
const armOrigin = `${((shoulder.x + auctioneerBox.width / 2) / auctioneerBox.width) * 100}% ${((shoulder.y + auctioneerBox.above) / auctioneerBox.height) * 100}%`;

export type Gavel = "ready" | "going" | "down";

const armMotion: Record<Gavel, string> = {
  ready: "",
  going: "animate-gavel-wave",
  down: "animate-gavel-strike",
};

const body = "M-98 -170V-226Q-98 -278 -46 -282H46Q98 -278 98 -226V-170Z";
const stand = "M-124 -186H124L104 0H-104Z";

export function AuctioneerArt({ gavel, lot }: { gavel: Gavel; lot?: number }) {
  return (
    <div className="relative">
      <svg viewBox={viewBox} className="block w-full">
        <g
          fill={navy}
          stroke={navy}
          strokeWidth={30}
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d={body} />
          <path d={stand} />
          <circle cx={0} cy={-340} r={54} />
          <path d="M-190 -196H190" strokeWidth={56} />
        </g>

        <path d={body} fill={suit} />
        <path d="M-30 -284L0 -190L30 -284Z" fill={wall} />
        <path d="M-10 -272H10L15 -196H-15Z" fill={roof} />
        <path
          d="M-40 -284L-8 -192M40 -284L8 -192"
          stroke="#02398a"
          strokeWidth={14}
        />
        <rect x={-18} y={-300} width={36} height={28} rx={10} fill="#dd9c6d" />

        <circle cx={0} cy={-340} r={52} fill={skin} />
        <path
          d="M-54 -336C-62 -404 -20 -410 4 -400C44 -408 62 -376 54 -336C46 -352 40 -364 28 -370C4 -360 -28 -360 -40 -368C-46 -358 -50 -348 -54 -336Z"
          fill="#6b3a1e"
        />
        <circle cx={-18} cy={-336} r={6} fill={navy} />
        <circle cx={18} cy={-336} r={6} fill={navy} />
        <path d="M-18 -316Q0 -290 18 -316Z" fill={navy} />

        <path d={stand} fill={roof} />
        <path d="M84 -186H124L104 0H72Z" fill={roofDark} />
        <rect x={-190} y={-210} width={380} height={28} rx={12} fill={lit} />
        <rect x={-70} y={-150} width={140} height={112} rx={14} fill={wall} />
        <g fill={navy} textAnchor="middle" fontWeight={700}>
          {lot ? (
            <>
              <text y={-116} fontSize={30}>
                LOT
              </text>
              <text y={-54} fontSize={64}>
                {lot}
              </text>
            </>
          ) : (
            <text y={-64} fontSize={92}>
              ?
            </text>
          )}
        </g>
      </svg>
      <div
        className={`absolute inset-0 will-change-transform motion-reduce:animate-none ${armMotion[gavel]}`}
        style={{ transformOrigin: armOrigin }}
      >
        <svg viewBox={viewBox} className="block w-full">
          <g strokeLinecap="round" strokeLinejoin="round" fill="none">
            <g stroke={navy}>
              <path d="M66 -248L112 -292" strokeWidth={66} />
              <path d="M116 -296L142 -338" strokeWidth={38} />
              <path d="M122 -354L162 -328" strokeWidth={62} />
            </g>
            <path d="M116 -296L142 -338" stroke="#a55b26" strokeWidth={13} />
            <path d="M122 -354L162 -328" stroke="#c87533" strokeWidth={34} />
            <path d="M66 -248L104 -284" stroke={suit} strokeWidth={38} />
            <circle cx={114} cy={-294} r={19} fill={skin} />
          </g>
        </svg>
      </div>
    </div>
  );
}
