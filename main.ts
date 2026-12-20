// What the Fridge Grumbles at 2 AM
// Writes the one-line fridge complaint to entry.txt in the output
// directory. Node.js standard library only: no network, no other runtime.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "It's 2 AM, Brian. Third empty water jug this week, cap screwed back on. I'm a fridge, not a wishing well. No coin, no refill.";

// Gate guard: the sealed scorer accepts UTF-8 text of 1 to 139
// characters, not only white space. Refuse to write anything else.
const length = [...entry].length;
if (entry.trim().length === 0 || length < 1 || length > 139) {
  throw new Error(`entry must be 1-139 characters, got ${length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line with no line breaks");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const destination = join(outputDir, "entry.txt");
writeFileSync(destination, entry, "utf8");

// Read the file back and verify it byte for byte, so a partial or
// altered write can never reach the judge unnoticed.
if (readFileSync(destination, "utf8") !== entry) {
  throw new Error("entry.txt on disk does not match the intended line");
}
