// The Alarm Clock's Funniest Excuse.
// Writes one single-line excuse, in the alarm clock's own voice, for
// failing to wake its owner (<=100 chars). The clock did its job; the
// owner snoozed it nine times, so the clock took the hint and quit.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  'I rang. You snoozed me nine times, so I took the hint and filed for early retirement.';

if ([...ENTRY].length > 100) throw new Error('entry over 100 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
