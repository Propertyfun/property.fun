// Downloads the latest UK House Price Index and saves the average prices the
// Higher or Lower game uses. Run with: npm run update-prices
import { writeFile } from "node:fs/promises";

const base =
  "https://publicdata.landregistry.gov.uk/market-trend-data/house-price-index-data/Average-prices-Property-Type-";
const output = new URL(
  "../src/games/higher-or-lower/prices.json",
  import.meta.url,
);

// Local authorities only. Counties, regions and nations would overlap with them.
const regions = {
  E06: "England",
  E07: "England",
  E08: "England",
  E09: "London",
  W06: "Wales",
  S12: "Scotland",
};
const types = ["Detached", "Semi_Detached", "Terraced", "Flat"];

/** The index is published about two months behind, so look back for the newest file. */
async function latest() {
  const now = new Date();
  for (let back = 1; back <= 6; back++) {
    const date = new Date(Date.UTC(now.getFullYear(), now.getMonth() - back));
    const month = date.toISOString().slice(0, 7);
    const response = await fetch(`${base}${month}.csv`);
    if (response.ok) return { date, month, csv: await response.text() };
  }
  throw new Error("No price file found in the last six months");
}

const { date, month, csv } = await latest();
const [header, ...lines] = csv.replace(/^\uFEFF/, "").trim().split(/\r?\n/);
const columns = header.split(",");

const areas = lines
  .filter((line) => line.startsWith(`${month}-01,`))
  .map((line) => {
    const cells = line.split(",");
    if (cells.length !== columns.length) throw new Error(`Bad row: ${line}`);
    return Object.fromEntries(columns.map((name, i) => [name, cells[i]]));
  })
  .filter((row) => regions[row.Area_Code.slice(0, 3)])
  .map((row) => ({
    name: row.Region_Name.trim()
      .replace("City of Kingston upon Hull", "Hull")
      .replace(/^City of (?!London)/, ""),
    region: regions[row.Area_Code.slice(0, 3)],
    prices: types.map((type) => Number(row[`${type}_Average_Price`])),
  }))
  // Skips places too small to have an average for every type of home
  .filter((area) => area.prices.every((price) => price > 0))
  .sort((a, b) => a.name.localeCompare(b.name));

if (areas.length < 300) throw new Error(`Only found ${areas.length} areas`);

const label = date.toLocaleDateString("en-GB", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const rows = areas.map((area) => `    ${JSON.stringify(area)}`).join(",\n");
await writeFile(
  output,
  `{\n  "month": "${label}",\n  "areas": [\n${rows}\n  ]\n}\n`,
);
console.log(`Saved ${areas.length} areas for ${label}`);
