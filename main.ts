// Call the Bitcoin number — make.fun entry.
//
// Assembles the fixed price call for 00:00 UTC on 8 December 2026 from
// typed fragments (price, timestamp, ETF outflow, Fed date) and writes the
// resulting single line to /output/entry.txt.
//
// Deterministic by construction: every fragment is a literal, there is no
// randomness, no clock, no network and no input. The entry is 194
// characters, inside the 1–280 gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

interface CallParts {
  asset: string;
  priceUsd: number;
  callTime: string;
  callDate: string;
  outflowUsdBillion: string;
  outflowSessions: number;
  fedDate: string;
}

const CALL: CallParts = {
  asset: "Bitcoin",
  priceUsd: 42100,
  callTime: "00:00 UTC",
  callDate: "8 December 2026",
  outflowUsdBillion: "5.24",
  outflowSessions: 13,
  fedDate: "9 December",
};

function formatPrice(usd: number): string {
  return `$${usd.toLocaleString("en-US")}`;
}

function renderCall(parts: CallParts): string {
  const head = [
    `${parts.asset} trades at ${formatPrice(parts.priceUsd)}`,
    `at ${parts.callTime} on ${parts.callDate},`,
  ].join(" ");
  const reason = [
    `because US spot ETFs have shed $${parts.outflowUsdBillion} billion`,
    `across ${parts.outflowSessions} sessions`,
    `and the outflow has not stopped ahead of the Fed meeting on ${parts.fedDate}.`,
  ].join(" ");
  return `${head} ${reason}`;
}

const line = renderCall(CALL);

// Guard the 1–280 character gate before anything is written.
if (line.length < 1 || line.length > 280) {
  throw new Error(`entry length ${line.length} outside 1–280 gate`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
process.stdout.write(line);
