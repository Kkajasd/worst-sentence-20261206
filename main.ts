// The Worst Sentence in a Code Review
// Writes one line — the single worst sentence someone could hear in a
// code review — to /output/entry.txt. Deterministic: no randomness,
// no network, no clock, no environment reads. The gate requires
// 1-280 UTF-8 characters of non-whitespace text, so we assert that
// here before writing.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I left 47 comments on your diff, and not a single one is about the code.";

// Self-check against the kit gate (1-280 chars, not only whitespace).
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry out of gate: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
