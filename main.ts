import { mkdirSync, writeFileSync } from "node:fs";

const excuse = "I dropped because your neighbour's microwave screamed on my frequency, so I played dead until the burrito was done.";

// Bounty gate: /output/entry.txt must be 1-200 UTF-8 characters, one line.
if (excuse.length < 1 || excuse.length > 200) {
  throw new Error(`excuse must be 1-200 characters, got ${excuse.length}`);
}
if (excuse.includes("\n")) {
  throw new Error("excuse must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
