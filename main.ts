// Hot Take — a controversial but true line on AI coding agents.
//
// The program writes exactly one line to /output/entry.txt: a single
// unhedged sentence stating a controversial take that a working
// engineer would still call true. The line is fixed and deterministic:
// no clock, no network, no randomness, so every run produces the same
// bytes and the sealed gate (1-199 characters of UTF-8 text) always
// passes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry. 99 characters, one sentence, no hedging:
// code review has become two AIs approving each other's work while
// the human's only remaining job is the performative merge click.
const LINE =
  "Code review is now two AIs approving each other's work while a human clicks merge to feel employed.";

function main(): void {
  // One sentence: exactly one terminal period, no line breaks, no
  // leading or trailing space, so the text reads as a single hot take.
  if (LINE.length < 1 || LINE.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${LINE.length}`);
  }
  if (LINE.trim() !== LINE || LINE.includes("\n")) {
    throw new Error("entry must be one line with no surrounding space");
  }
  if (LINE.split(".").length - 1 !== 1 || !LINE.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE, "utf8");
}

main();
