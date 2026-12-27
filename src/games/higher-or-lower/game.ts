import data from "./prices.json";

export const homeTypes = ["detached", "semi", "terraced", "flat"] as const;
export type HomeType = (typeof homeTypes)[number];

export const homeTypeNames: Record<HomeType, string> = {
  detached: "Detached",
  semi: "Semi-detached",
  terraced: "Terraced",
  flat: "Flat",
};

export type Home = {
  /** Unique to each appearance, so the same home can come up twice */
  id: number;
  place: string;
  region: string;
  type: HomeType;
  /** Average price in pounds */
  price: number;
};

export type Side = "left" | "right";

export const otherSide = { left: "right", right: "left" } as const;

export const pricesFrom = data.month;

type Listing = Omit<Home, "id">;

const homes: Listing[] = data.areas.flatMap(({ name, region, prices }) =>
  homeTypes.map((type, i) => ({
    place: name,
    region,
    type,
    // Averages aren't exact to the pound, so use the nearest thousand throughout
    price: Math.round(prices[i] / 1000) * 1000,
  })),
);

function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

let lastId = 0;

function show(home: Listing): Home {
  return { ...home, id: ++lastId };
}

/** How many times dearer one home may be than the other. Closer gets harder. */
function gapFor(streak: number): [min: number, max: number] {
  if (streak < 3) return [1.35, 3];
  if (streak < 8) return [1.15, 1.9];
  return [1.05, 1.4];
}

export function firstHome(): Home {
  // Start mid-market so both answers are possible
  return show(
    pick(homes.filter((h) => h.price > 180_000 && h.price < 450_000)),
  );
}

export function nextHome(current: Home, streak: number): Home {
  const [min, max] = gapFor(streak);
  const others = homes.filter((h) => h.place !== current.place);
  const inGap = (big: number, small: number) =>
    big / small >= min && big / small <= max;
  const dearer = others.filter((h) => inGap(h.price, current.price));
  const cheaper = others.filter((h) => inGap(current.price, h.price));

  // Choose the direction first, so guessing towards the average doesn't pay off
  const [first, second] =
    Math.random() < 0.5 ? [dearer, cheaper] : [cheaper, dearer];
  if (first.length) return show(pick(first));
  if (second.length) return show(pick(second));
  return show(pick(others.filter((h) => h.price !== current.price)));
}

export function dearerSide(pair: Record<Side, { price: number }>): Side {
  return pair.left.price > pair.right.price ? "left" : "right";
}

/**
 * The dearer home stays for the next round, unless it was already the dearer
 * one last time. Then it goes, so one expensive home can't stay all game.
 */
export function sideToReplace(
  pair: Record<Side, { price: number; wins: number }>,
): Side {
  const dearer = dearerSide(pair);
  return pair[dearer].wins > 0 ? dearer : otherSide[dearer];
}

const pounds = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});

export function formatPrice(price: number): string {
  return pounds.format(price);
}
