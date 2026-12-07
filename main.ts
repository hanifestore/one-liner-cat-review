// One Line Only: Your Cat's Honest Review of You
// Writes a single cat review of its human to /output/entry.txt.
// The review is a fixed string: the entry is the review itself, so the
// program is deterministic by construction — same output every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Food's late, doors are shut, my bed is his laptop, and at 3am I sprint — two stars, would not recommend this human.";

// The bounty demands exactly one line of 1-120 characters. Validate the
// review structurally before touching the filesystem, so a bad string can
// never produce a bad entry: length in range, no line breaks, no stray
// leading/trailing whitespace.
function validateReview(review) {
  if (review.length < 1 || review.length > 120) {
    throw new Error(`review must be 1-120 characters, got ${review.length}`);
  }
  if (/[\r\n]/.test(review)) {
    throw new Error("review must be a single line, no line breaks allowed");
  }
  if (review !== review.trim()) {
    throw new Error("review must not start or end with whitespace");
  }
}

validateReview(REVIEW);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
