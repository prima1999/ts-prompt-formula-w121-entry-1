import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

// One-Shot TypeScript Prompt Formula.
// A program that writes out the reusable prompt formula a developer hands
// to an AI coding agent to ship a clean, zero-bug TypeScript app in one
// pass. The formula is data: plain lines, no input, no network, no secrets.
// The grader runs this file and reads /output/entry.txt.

const FORMULA: string[] = [
  'Paste this to your coding agent: "Build [APP] using [STACK].',
  "You are a senior TypeScript engineer, and this must ship in one pass with zero known bugs.",
  "(1) Types: strict mode, no `any`, no `as`, no ts-ignore, no `!`; validate every external input at the boundary.",
  "(2) Errors: typed errors only, log with context, never swallow one, never leave a promise unhandled.",
  "(3) Tests: unit tests for every function, integration tests for every feature, a test for every error path and edge case.",
  "(4) Gate: `tsc --noEmit`, lint, and tests — all green, no exceptions, no waivers; any failure means fix and rerun all three.",
  '(5) Proof: run the app end to end as a user would, then paste the passing test, build, and lint output before saying shipped."',
  "Works for any app: change [APP], [STACK], and the feature list.",
  'Short form for repeat use: "Strict TS, no escape hatches, typed errors everywhere, tests for every path, typecheck + lint + tests all green, show the proof before saying shipped."',
];

const text: string = FORMULA.join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

const digest: string = createHash("sha256").update(text, "utf8").digest("hex");
console.log(`wrote /output/entry.txt (${text.length} chars, sha256 ${digest})`);
