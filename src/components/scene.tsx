/**
 * The landscape behind the logo. It uses the logo artwork's coordinate system
 * (1254 units wide), so the hill and skyline line up with it at every size and
 * spill out past the viewBox to the edges of the screen.
 */

type Building = {
  x: number;
  width: number;
  top: number;
  /** Which of the six windows are lit, left to right then down. */
  lit?: string;
};

const buildings: Building[] = [
  { x: -1500, width: 150, top: 560, lit: "111111" },
  { x: -1330, width: 110, top: 480, lit: "000111" },
  { x: -1180, width: 170, top: 610, lit: "111000" },
  { x: -960, width: 120, top: 500, lit: "011100" },
  { x: -820, width: 150, top: 430, lit: "011111" },
  { x: -650, width: 110, top: 560, lit: "110011" },
  { x: -520, width: 130, top: 400, lit: "010011" },
  { x: -370, width: 150, top: 500, lit: "111101" },
  { x: -200, width: 110, top: 450, lit: "111111" },
  { x: -70, width: 100, top: 560, lit: "011111" },
  { x: 50, width: 90, top: 535, lit: "101101" },
  { x: 80, width: 82, top: 432, lit: "110111" },
  { x: 172, width: 100, top: 338, lit: "111100" },
  { x: 250, width: 80, top: 427 },
  { x: 995, width: 80, top: 337, lit: "001100" },
  { x: 1092, width: 82, top: 401, lit: "101011" },
  { x: 1140, width: 62, top: 510 },
  { x: 1250, width: 110, top: 470, lit: "111011" },
  { x: 1380, width: 140, top: 390, lit: "110111" },
  { x: 1540, width: 110, top: 520, lit: "011111" },
  { x: 1670, width: 160, top: 440, lit: "111110" },
  { x: 1850, width: 120, top: 360, lit: "110101" },
  { x: 1990, width: 150, top: 500, lit: "111110" },
  { x: 2160, width: 110, top: 580, lit: "011111" },
  { x: 2290, width: 160, top: 470, lit: "101101" },
  { x: 2470, width: 130, top: 560, lit: "010100" },
  { x: 2620, width: 160, top: 500, lit: "111000" },
];

const nearClouds = [
  "translate(172 147)",
  "translate(1500 60) scale(1.3)",
  "translate(-1150 190) scale(.9)",
];

const farClouds = [
  "translate(935 207) scale(.74)",
  "translate(-620 30) scale(1.2)",
  "translate(2150 200) scale(.8)",
  "translate(640 -220)",
];

const cloudPath =
  "M34 122a34 34 0 0 1-2-76 38 38 0 0 1 32 4 56 56 0 0 1 110-3 38 38 0 1 1 10 75Z";

const hillPath =
  "M-3200 740C-2500 650-1900 790-1300 800S-250 739 0 665.7Q627 482.3 1254 665.7C1504 739 1900 830 2500 790S3700 700 4500 760V5000H-3200Z";

const canvas = { x: -3200, width: 7700 };

function Windows({ x, width, top, lit = "" }: Building) {
  const centre = x + width / 2;
  return [...lit].map((on, i) =>
    on === "1" ? (
      <rect
        key={i}
        x={centre + (i % 2 ? 6 : -26)}
        y={top + 38 + Math.floor(i / 2) * 62}
        width={19}
        height={42}
        rx={3}
      />
    ) : null,
  );
}

function Clouds({ at, className }: { at: string[]; className: string }) {
  return (
    <g className={`${className} motion-reduce:animate-none`}>
      {at.map((transform) => (
        <use key={transform} href="#cloud" transform={transform} />
      ))}
    </g>
  );
}

export function Scene() {
  return (
    <svg
      viewBox="0 100 1254 1045"
      aria-hidden="true"
      className="absolute inset-0 size-full overflow-visible"
    >
      <defs>
        <linearGradient
          id="sky"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="-500"
          x2="0"
          y2="700"
        >
          <stop offset="0" stopColor="#003a9e" />
          <stop offset=".55" stopColor="#0150bd" />
          <stop offset=".8" stopColor="#0180e8" />
          <stop offset="1" stopColor="#02aafd" />
        </linearGradient>
        <linearGradient
          id="ground"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="640"
          x2="0"
          y2="2300"
        >
          <stop offset="0" stopColor="#0150b0" />
          <stop offset=".2" stopColor="#0157c6" />
          <stop offset="1" stopColor="#013da1" />
        </linearGradient>
        <linearGradient id="puff" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".5" stopColor="#fff" />
          <stop offset="1" stopColor="#c3e4fd" />
        </linearGradient>
        <filter
          id="soft"
          filterUnits="userSpaceOnUse"
          {...canvas}
          y={400}
          height={4600}
        >
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <path id="cloud" fill="url(#puff)" d={cloudPath} />
        <path id="hill" d={hillPath} />
      </defs>

      <rect {...canvas} y={-3000} height={4200} fill="url(#sky)" />
      <Clouds at={nearClouds} className="animate-drift" />
      <Clouds at={farClouds} className="animate-drift-slow" />

      <g fill="#0157bd">
        {buildings.map(({ x, width, top }) => (
          <rect
            key={x}
            x={x}
            y={top}
            width={width}
            height={1000 - top}
            rx={12}
          />
        ))}
      </g>
      <g fill="#f4ee8e">
        {buildings.map((building) => (
          <Windows key={building.x} {...building} />
        ))}
      </g>

      {/* Stacked copies of one curve: highlight, grass, shade, then ground */}
      <use href="#hill" fill="#dff734" />
      <use href="#hill" y={12} fill="#bceb19" />
      <use href="#hill" y={42} fill="#7ccf0b" />
      <use href="#hill" y={76} fill="url(#ground)" filter="url(#soft)" />
    </svg>
  );
}
