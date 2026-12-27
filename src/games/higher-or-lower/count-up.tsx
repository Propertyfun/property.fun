import { useEffect, useEffectEvent, useState } from "react";
import { formatPrice } from "./game";

const duration = 1400;

/** Counts from £0 to a price, slowing as it gets close, then calls `onDone`. */
export function CountUp({ to, onDone }: { to: number; onDone: () => void }) {
  const [value, setValue] = useState(0);
  const finish = useEffectEvent(onDone);

  useEffect(() => {
    let frame = 0;
    let started: number | undefined;

    function step(now: number) {
      started ??= now;
      const progress = Math.min((now - started) / duration, 1);
      if (progress === 1) {
        finish();
        return;
      }
      const eased = 1 - (1 - progress) ** 3;
      setValue(Math.round((to * eased) / 1000) * 1000);
      frame = requestAnimationFrame(step);
    }

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [to]);

  return (
    <span className="relative inline-block">
      {/* Sets the board to its final width. The font's digits vary in width, so
          it would wobble if it followed the count. */}
      <span aria-hidden="true" className="invisible">
        {formatPrice(to)}
      </span>
      <span className="absolute inset-0">{formatPrice(value)}</span>
    </span>
  );
}
