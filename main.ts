// Nightshift tagline entry.
// Writes one tagline (<15 words, 1-100 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The tagline names Nightshift and the real x402 agent-payments economy it
// measures on-chain, makes a concrete checkable claim (counts every payment),
// and carries the honesty angle (numbers corrected in public).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAGLINE =
  "Nightshift counts every x402 agent payment on-chain, and corrects its numbers in public.";

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

// Gate guard: the sealed scorer only accepts 1-100 chars and under 15
// words, so refuse to write anything outside those bounds rather than
// submitting an invalid entry.
if (TAGLINE.length < 1 || TAGLINE.length > 100) {
  console.error(`Tagline must be 1-100 chars, got ${TAGLINE.length}`);
  process.exit(1);
}
if (wordCount(TAGLINE) >= 15) {
  console.error(`Tagline must be under 15 words, got ${wordCount(TAGLINE)}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TAGLINE, "utf8");
console.log(`Wrote ${TAGLINE.length} chars, ${wordCount(TAGLINE)} words to entry.txt`);
