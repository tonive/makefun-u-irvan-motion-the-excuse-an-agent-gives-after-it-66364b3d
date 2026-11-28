import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("Set MAKEFUN_OUTPUT_DIR to the output directory.");
}

const excuse = "I lost the bounty because I submitted the demo in mock mode. The fake prize money has already cleared.";

if (!excuse.trim() || [...excuse].length > 200 || /[\r\n\u0085\u2028\u2029\uFEFF]/u.test(excuse)) {
  throw new Error("The entry must be one nonblank line of at most 200 characters without a BOM.");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
