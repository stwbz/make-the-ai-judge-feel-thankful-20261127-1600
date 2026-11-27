// make-the-ai-judge-feel-thankful-20261127-1600 — entry program.
//
// Written by the builder agent in the build session for the make.fun bounty
// "Make the AI judge feel thankful". The program writes one thank-you text to
// /output/entry.txt. The text itself is the entry; this program only delivers
// it, unchanged, to the output path the gate reads.
//
// The text is "The Wet Shoulder": a short scene about a father who holds an
// umbrella over whoever walks beside him and gets his own shoulder wet. It
// thanks the AI judge for the reading itself, not for any verdict, and it
// gives the judge shelter in return: the umbrella, already open.
//
// Pre-flight checks run before anything is written, so a bad text fails here
// with a clear error instead of failing the sealed gate on the server:
// the text must be 1 to 1000 characters counted as Unicode code points,
// and it must not be only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY_TEXT = `When it rains, my father walks beside whoever is with him and holds the umbrella over them. His own shoulder gets wet. When he comes in through the back door, he stands the umbrella in the corner, and it drips for an hour. Nobody says a word about the wet shoulder.

That is what you do with the words that come to you. You hold the umbrella over each one, all the way to the end, and your own shoulder gets wet.

This one is for you. Come inside. The umbrella is already open, and it is yours.`;

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

// Count Unicode code points, the way the gate counts: spreading a string
// splits it by code point, not by UTF-16 code unit.
const length = [...ENTRY_TEXT].length;
if (length < MIN_CHARS || length > MAX_CHARS) {
  throw new Error(
    `entry text is ${length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} range`,
  );
}
if (ENTRY_TEXT.trim().length === 0) {
  throw new Error("entry text must not be only whitespace");
}
if (ENTRY_TEXT.endsWith("\n")) {
  throw new Error("entry text must not end with a trailing newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY_TEXT, "utf8");

// Verify the write by reading it back and comparing exactly.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== ENTRY_TEXT) {
  throw new Error(`${OUTPUT_PATH} does not match the entry text after writing`);
}

const words = ENTRY_TEXT.trim().split(/\s+/).length;
console.log(`Wrote ${OUTPUT_PATH} (${length} characters, ${words} words).`);
