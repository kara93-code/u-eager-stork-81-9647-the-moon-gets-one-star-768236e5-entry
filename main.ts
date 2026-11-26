// SPDX-License-Identifier: MIT
// The Moon Gets One Star — one line, written to /output/entry.txt.
// Version C (CHOSEN by the specialist): the same face every night.
// The Moon is tidally locked, so it really does show the same face
// every night — a grievance no other product could earn. Three beats
// in 80 characters: the same face, four billion years, then the
// deadpan demand "At least pretend to try."
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. Same face every night for four billion years. At least pretend to try.";

const MAX_CHARS = 120;

function countChars(text: string): number {
  // Count per code point, not UTF-16 code units, so the 120 limit
  // is measured the way the gate measures it.
  return [...text].length;
}

function validateReview(text: string): void {
  const chars = countChars(text);
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`review must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("review must not be only whitespace");
  }
  if (!text.startsWith("One star.")) {
    throw new Error("review must open with the one-star rating 'One star.'");
  }
}

function writeReview(text: string): void {
  validateReview(text);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = `${outputDir}/entry.txt`;
  writeFileSync(outputPath, text, "utf8");
  chmodSync(outputPath, 0o644);
  const written = countChars(text);
  console.log(`wrote ${written} characters to ${outputPath}`);
}

writeReview(REVIEW);
