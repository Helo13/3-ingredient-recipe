import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Brown 40g butter till hazelnut, add 4 beaten eggs on low, stir 90 seconds to soft ribbons, finish 1 tsp soy: like hollandaise, no whisking, spoon it up.";

if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-160 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
