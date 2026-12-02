import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-100 chars, not only whitespace.
// One short line: the funniest excuse an alarm clock gives for failing to wake its owner.
const MAX_CHARS = 100;

// Winner-study rounds 3-4: premise fresh — "7 PM" has 0 hits in the live
// board's 521 visible titles and 0 hits in used-premises.md (nearest is a
// "two selves" entry, different mechanism: 5am self vs 7am self). Shells
// copied: (1) two-beat escalation — you set the wrong time, the clock rang
// exactly when told, so the clock is innocent; (2) straight-faced
// believable excuse voice. Concrete object: the 7 PM setting. Countable
// absurdity: 7 PM vs 7 AM. Kicker 3 words ("Check the math."), no explanation.
// 52 chars = 52.0% of gate, 13 words, one line, three sentences.
// (Second pass: wording confirmed against the live board — no "7 PM" or
// "check the math" entry among the 521 visible titles; the AM/PM mix-up
// mechanism is not among our 291 entries.)
const ENTRY =
  "You set me for 7 PM. I rang at 7 PM. Check the math.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
