/**
 * Clouds that drift slowly across the whole screen and wrap around. Each one is
 * its own element, so the browser can move it without redrawing the landscape.
 */

type Cloud = {
  /** Position and size as percentages of the scene */
  top: number;
  width: number;
  /** Seconds to cross the screen */
  duration: number;
  /** How far across it starts, from 0 to 1 */
  start: number;
  /** Left out on phones, where the sky is narrow */
  wideOnly?: boolean;
};

const clouds: Cloud[] = [
  { top: 8.6, width: 16, duration: 170, start: 0.12, wideOnly: true },
  { top: 4.5, width: 17.8, duration: 150, start: 0.38 },
  { top: 10, width: 13.5, duration: 210, start: 0.66 },
  { top: -4, width: 23, duration: 130, start: 0.86, wideOnly: true },
  { top: -31, width: 17.8, duration: 190, start: 0.52 },
];

export function Clouds() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2"
    >
      {/* Shared by every cloud, so it can't live inside one that may be hidden */}
      <svg className="absolute size-0">
        <linearGradient id="puff" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".5" stopColor="#fff" />
          <stop offset="1" stopColor="#c3e4fd" />
        </linearGradient>
      </svg>
      {/* As tall as the scene, so clouds can be sized against its height */}
      <div className="absolute inset-0 [container-type:size]">
        {clouds.map(({ top, width, duration, start, wideOnly }) => (
          <svg
            key={start}
            viewBox="-6 -4 232 130"
            // Paused, not removed, for reduced motion, so they keep their places
            className={`absolute left-0 animate-float will-change-transform motion-reduce:[animation-play-state:paused] ${wideOnly ? "max-sm:hidden" : ""}`}
            style={{
              top: `${top}%`,
              // Widths are percentages of the scene, which is 1.2 times as wide as tall
              width: `${(width * 1.2).toFixed(2)}cqh`,
              animationDuration: `${duration}s`,
              animationDelay: `${-duration * start}s`,
            }}
          >
            <path
              fill="url(#puff)"
              d="M34 122a34 34 0 0 1-2-76 38 38 0 0 1 32 4 56 56 0 0 1 110-3 38 38 0 1 1 10 75Z"
            />
          </svg>
        ))}
      </div>
    </div>
  );
}
