// Call the Bitcoin number — make.fun entry.
//
// Writes one fixed Bitcoin price call — a definite price for 00:00 UTC on
// 8 December 2026, plus one sentence of reasoning — to /output/entry.txt.
//
// Deterministic by construction: the call is a constant, there is no
// randomness, no clock, no network and no input. Every run writes the exact
// same bytes. The entry is 194 characters, inside the 1–280 gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Bitcoin trades at $42,100 at 00:00 UTC on 8 December 2026, because US spot ETFs have shed $5.24 billion across 13 sessions and the outflow has not stopped ahead of the Fed meeting on 9 December.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length} characters to ${outPath}`);
