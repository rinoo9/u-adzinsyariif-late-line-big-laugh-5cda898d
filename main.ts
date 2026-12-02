// Late Line, Big Laugh — make.fun bounty u-adzinsyariif-late-line-big-laugh-5cda898d
// Deterministic: writes one fixed line to /output/entry.txt (1-140 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late — my car broke down, so I took the bus, which also broke down, which is when I realised I was the common denominator.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
