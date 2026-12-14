import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Final line for "The Funniest Excuse You Overslept With" (v2, tightened from v1):
// v1 was "...all night, then woke up trapped..."; v2 swaps in "overnight and
// woke up" so the punchline ("trapped inside my own out-of-office auto-reply")
// arrives two characters sooner. See docs/candidates.md for the full comparison.
const LINE =
  "I dreamed in spreadsheets overnight and woke up trapped inside my own out-of-office auto-reply.";

function assertValid(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`Line must be 1-120 characters, got ${line.length}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be all whitespace.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Line must be a single line.");
  }
}

assertValid(LINE);

const here = dirname(fileURLToPath(import.meta.url));
const outPath = join(here, "output", "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${outPath} (${LINE.length} characters)`);
