// BTC Tomorrow: Sharpest Price Call Wins — make.fun
// Call for tomorrow (Wed 9 Dec 2026), researched in-window on Tue 8 Dec 2026
// morning WIB: BTC ~$47,800 after a +17% short-covering rebound from the
// Sat 5 Dec low near $40,800; spot ETF outflows $1.8B last week ($6.2B in
// November); the FOMC decides on Wed 9 Dec, a 25bp hike to 4.00-4.25%
// priced ~95% (CME FedWatch), so the move comes from its 2027 guidance.
// Thesis: the rebound was short covering, not new demand — a hawkish
// hold of the priced-in hike drains it back to support. One direction,
// one target, one exact invalidation price.
import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "Tomorrow BTC fades to $45,100 as the FOMC delivers its fully priced 25bp hike to 4.00–4.25% with hawkish 2027 guidance, draining a short-covering rebound that $1.8B of weekly ETF outflows never backed. Dead if BTC prints above $49,350.";

const OUT = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, CALL + "\n", "utf8");
