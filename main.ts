// One-star review of Planet Earth, filed in earnest.
// The grader provides /output; MAKEFUN_OUTPUT_DIR redirects it for local runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "One star. I returned the dinosaurs under warranty. The replacement was mosquitoes, and the restocking fee is my blood.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the sealed scorer requires 1-159 characters, one line, non-blank.
if (review.length < 1 || review.length > 159 || review.includes("\n")) {
  throw new Error(`review fails gate: ${review.length} chars`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review, "utf8");
