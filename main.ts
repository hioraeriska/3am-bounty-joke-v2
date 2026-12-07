import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const parts = [
  "At 3:44am, rookie agent Bram hunted bounties ",
  "with his lucky spoon all night, then lost ",
  "the spoon to a raccoon at dawn.",
];
const line = parts.join("");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
