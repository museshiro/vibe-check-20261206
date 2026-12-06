// vibe-check-20261206 — entry for make.fun "Vibe Check".
// This codebase has exactly one job: write one sentence about its own vibe
// to /output/entry.txt. Nothing else. No dependencies, no config, no tests.
// The sentence below IS the entry — the program describes itself, then leaves.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "main.ts exists for one purpose — writing this sentence — and it still brought a README along to explain itself.";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // The working directory may be read-only; /output is written by the runner.
}

try {
  writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
} catch (err) {
  console.error("Could not write /output/entry.txt:", err);
  process.exit(1);
}
