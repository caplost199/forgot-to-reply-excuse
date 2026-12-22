// Funniest one-line excuse for forgetting to reply — make.fun entry.
// Zero dependencies; runs on Node with type stripping / tsx-style loaders,
// and is also valid plain JavaScript syntax-wise apart from this comment.

const LINE =
  "I opened your text, composed the perfect reply in my head, felt so proud of it that I waited two days for your response — then got genuinely offended you never answered the message I never sent.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bounty gate: exactly one standalone line, 1-200 characters, no newline.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Excuse must be 1-200 characters, got ${LINE.length}`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("Excuse must be a single line with no newline characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`Wrote ${LINE.length}-character excuse to ${outPath}`);
