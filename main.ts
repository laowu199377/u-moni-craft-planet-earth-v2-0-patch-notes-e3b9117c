// Planet Earth v2.0 Patch Notes — entry program.
//
// Writes a single line in the voice of a software changelog for
// Planet Earth v2.0, to $MAKEFUN_OUTPUT_DIR/entry.txt. The output
// is deterministic: the same line is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The patch note. It keeps a straight engineer's face and commits
// to the changelog fiction: a fix (Mondays no longer repeat weekly,
// now on a trial basis) plus a known issue (the other sock, located
// in a parallel dimension, will not be returned). Both halves recast
// something true and mildly annoying about the world as a software
// change, and the turn — the sock being found but unreturned —
// lands on the last words. Both halves are planet-scale changes, not
// human-scale complaints, which is what keeps the changelog fiction
// intact. 174 characters, inside the 1-180 gate.
const LINE =
  "Fixed: Mondays no longer repeat weekly; each Monday now occurs once, on a trial basis. Known issue: the other sock was found in a parallel dimension and will not be returned.";

// The gate allows 1 to 180 characters; refuse to write anything
// outside it so a bad line can never reach the judge.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-180 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
