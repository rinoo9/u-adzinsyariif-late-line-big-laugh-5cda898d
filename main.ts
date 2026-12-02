// Late Line, Big Laugh — make.fun bounty u-adzinsyariif-late-line-big-laugh-5cda898d
// Deterministic: writes one fixed line to /output/entry.txt (1-140 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late — I was stuck behind a hearse, and out of respect I let my career go first.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
