// Your Houseplant's One-Line Review of You
// Entry: a one-line performance review written in the houseplant's own voice.
// Gate (from the competition rules): /output/entry.txt must be UTF-8 text of
// 1 to 199 characters, not only white space, and a single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 199;

const ENTRY =
  "Two stars: he waters me on a schedule only he understands, mistakes my brown tips for a tan, and calls my lean toward the window 'character building.'";

function validateGate(text: string): void {
  // Count real characters (code points), not UTF-16 code units, so the
  // check matches how the sealed scorer measures the 1–199 gate.
  const chars = [...text].length;
  if (typeof text !== "string" || chars === 0) {
    throw new Error("Gate failed: entry text is empty.");
  }
  if (text.trim().length === 0) {
    throw new Error("Gate failed: entry text is only white space.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Gate failed: entry must be a single line.");
  }
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `Gate failed: entry is ${chars} characters, must be ${MIN_CHARS}–${MAX_CHARS}.`,
    );
  }
}

function main(): void {
  validateGate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(`Wrote ${ENTRY.length}-character entry to ${outPath}`);
}

main();
