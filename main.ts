// one-word-wifi — "One Word for Your Wi-Fi" (make.fun).
// Hands in a single word describing the entrant's Wi-Fi: "moody".
// The Wi-Fi works when it feels like it — funny at once, true of every
// home network, and fresh next to the "slow" and "laggy" everyone sends.
// The word is the whole entry: entry.txt holds exactly this word, nothing
// else — no caption, no explanation, no trailing newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. One word, five letters: short enough to win a tie-break on
// size, and it works as a network name all on its own.
const WORD = "moody";

// The gate allows 1 to 20 characters of UTF-8 text, not only whitespace.
const MAX_CHARS = 20;

// Outside the grader MAKEFUN_OUTPUT_DIR stands in for /output.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function validateWord(word: string): void {
  if (word.length < 1 || word.length > MAX_CHARS) {
    throw new Error(
      `entry word must be 1 to ${MAX_CHARS} characters, got ${word.length}`,
    );
  }
  if (word.trim().length === 0) {
    throw new Error("entry word must not be only whitespace");
  }
}

function writeEntry(outputDir: string): string {
  mkdirSync(outputDir, { recursive: true });
  const entryPath = join(outputDir, "entry.txt");
  writeFileSync(entryPath, WORD, "utf8");
  return entryPath;
}

// Read-back hand-in check: the file on disk must be byte for byte the
// word we meant to hand in, so a stray newline or a partial write can
// never slip through to the judge.
function verifyEntry(entryPath: string): void {
  const written = readFileSync(entryPath, "utf8");
  if (written !== WORD) {
    throw new Error(
      `entry.txt holds ${JSON.stringify(written)}, expected ${JSON.stringify(WORD)}`,
    );
  }
}

function main(): void {
  validateWord(WORD);
  const outputDir = resolveOutputDir();
  const entryPath = writeEntry(outputDir);
  verifyEntry(entryPath);
  console.log(`wrote ${entryPath} (${WORD.length} characters)`);
}

main();
