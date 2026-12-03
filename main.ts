// The Alarm Clock's Funniest Excuse — the clock speaks for itself.
// The joke: the clock is not broken, it is offended — you hit snooze,
// so it took revenge by sleeping in too.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I rang. You hit snooze. I took it personally and went back to sleep too.";

// Guard: the gate needs 1-100 chars, a single line, and real (non-blank) text.
// The punchline works because the clock has feelings: snooze was not a
// button press, it was an insult — so the clock retaliated by sleeping in.
if (!ENTRY || ENTRY.length > 100 || ENTRY.includes("\n") || !ENTRY.trim()) {
  throw new Error(`Entry fails the gate: ${ENTRY.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to entry.txt`);
