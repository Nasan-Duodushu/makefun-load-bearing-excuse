// Load-Bearing Excuse: one line, written to /output/entry.txt.
//
// The excuse that convinces is not the absurd one; it is the one where
// another team has quietly built on the workaround. Finance reconciling
// against the fallback's numbers makes "just delete it" a restatement,
// not a cleanup — that is why this line, and not a sleep() joke, ships.

import { mkdirSync, writeFileSync } from 'node:fs';

const LINE =
  "I hard-coded that fallback for one bad deploy, but finance now reconciles against its slightly wrong totals — fix it, and the books stop balancing.";

function assertEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.includes('\n')) throw new Error('entry must be one line');
  if (text.trim() !== text) throw new Error('entry must not pad with whitespace');
}

assertEntry(LINE);
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', LINE, 'utf8');
console.log(`${LINE.length} chars: ${LINE}`);
