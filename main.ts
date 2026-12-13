import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One exact number, one concrete reason — no range, no hedge.
// Anchored 13 Dec near $47,625 after the 10 Dec flush to ~$46,700:
// a washed-out tape plus dated expiry hedging beats a trend guess.
const line =
  "$49,180 on Friday 18 Dec: $10B of Q4 long liquidations washed positioning clean, so triple-witching dealer hedging squeezes shorts toward $50k into thin holiday liquidity.";

if (line.includes("\n")) throw new Error("entry must be a single line");
if (line.trim() !== line) throw new Error("entry must be trimmed");
if (line.length > 199) throw new Error(`entry too long: ${line.length} chars`);
if (!/\$\d{2},\d{3}\b/.test(line)) throw new Error("entry needs one exact USD number");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`chars: ${line.length}`);
