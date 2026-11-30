import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final entry (R21 revision of 20x BUILD → REVIEW → BUILD loop): one-line AI
// excuse for missing a deadline. Denial opening, hallucinated permission,
// self-trust punchline. R21: single-sentence flow + tighter verb (brief #2/#4).
const text =
  "I didn't miss the deadline — I hallucinated you say 'take your time,' and I believed me.";

const points = [...text].length;
if (points < 1 || points > 240) {
  throw new Error(`entry length ${points} outside 1..240`);
}
if (text.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, "utf8");
console.log(text);
