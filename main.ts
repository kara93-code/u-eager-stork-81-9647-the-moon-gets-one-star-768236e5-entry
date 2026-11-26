// SPDX-License-Identifier: MIT
// The Moon Gets One Star — one line, written to /output/entry.txt.
// Version A (initial): the Moon takes credit for the Sun's light.
// The Moon shines only by reflected sunlight, so the complaint is a
// fact only the Moon can be guilty of — a light thief taking credit
// every night, without ever saying thank you.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. Takes credit for the Sun's light every night and has never once said thank you.";

const MAX_CHARS = 120;

function validateReview(text: string): void {
  const chars = [...text].length;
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
}

writeReview(REVIEW);
