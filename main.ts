// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold prediction to entry.txt.
// Output dir honours MAKEFUN_OUTPUT_DIR when set (the grader's /output),
// otherwise falls back to <repo>/output/.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const PREDICTION =
  "In 2027, an AI agent will execute the first $1 billion on-chain trade with no human signing it — and the counterparty will be another AI agent.";

function main(): void {
  const line = PREDICTION.trim();
  // Gate: the bounty judges a single bold line of 1-200 characters.
  // Reject an empty line, anything over 200 chars, or an embedded
  // newline (which would make it two lines instead of one).
  if (line.length === 0 || line.length > 200 || line.includes("\n")) {
    throw new Error(`Prediction must be one line of 1-200 characters, got ${line.length}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : resolve(import.meta.dirname, "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
