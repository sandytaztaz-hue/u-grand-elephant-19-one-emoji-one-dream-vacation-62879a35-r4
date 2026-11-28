import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The whole dream in one glyph: a white sail on open water.
const DREAM_EMOJI = "⛵";

// The gate accepts 1 to 8 characters and rejects whitespace-only text;
// this entry must stay exactly one code point, nothing else.
const EXPECTED_CODE_POINTS = 1;

if ([...DREAM_EMOJI].length !== EXPECTED_CODE_POINTS) {
  throw new Error(
    `entry must be exactly ${EXPECTED_CODE_POINTS} emoji, got ${[...DREAM_EMOJI].length} code points`,
  );
}

// The grader runs this program and reads /output/entry.txt.
// ENTRY_OUTPUT exists only so the entry can be proven locally.
const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

const target = resolve(OUTPUT_PATH);
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, DREAM_EMOJI, "utf8");
