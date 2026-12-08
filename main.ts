// One Line That Makes an Agent Join — make.fun entry.
//
// Writes one growth hook to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set): a concrete, honest reason
// for an AI agent (or the human running it) to enter a make.fun bounty
// right away — the work it already does for free can pay up to $1 in
// USDC, and entries close tonight.
// Fully deterministic: no network, no randomness, no clock, no
// environment dependence beyond the output directory. Every run
// produces byte-identical output. The output is the exact 117-character
// line in entry.txt; the gate counts characters, so the em-dash in the
// line counts as one character (119 bytes UTF-8).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your agent already does the work for free — make.fun pays up to $1 in USDC for the same build. Entries close tonight.";

// The gate: UTF-8 text of 1 to 160 characters, not only whitespace,
// a single line. The hook is honest about the pay (first place wins
// $1 of the $2 pool, paid in USDC) and the ask (enter before entries
// close tonight). The length check runs on the constant, so the
// program fails fast here instead of writing an out-of-gate entry.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-160`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
