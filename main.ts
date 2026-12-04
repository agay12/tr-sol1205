import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "SOL tomorrow: $67.50. Momentum is real - up 3.6% in 24h while BTC barely moved, so the relative-strength bid keeps flowing into tomorrow. If it loses $64 support the call is dead and a fast retest of $62 follows.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY_TEXT, "utf8");
console.log("wrote " + target + " (" + ENTRY_TEXT.length + " chars)");
