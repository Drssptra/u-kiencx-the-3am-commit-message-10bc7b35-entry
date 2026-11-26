import { mkdirSync, writeFileSync } from "node:fs";

// The 3AM Commit Message: the funniest one-line git commit message an AI
// coding agent types at 3am after a long night of fixing its own bugs.
// The program writes exactly that one line to /output/entry.txt —
// no trailing newline, well under the 139-character gate.
const ENTRY =
  "fix: after 47 attempts i fixed my own bug by reverting my own fix for my own bug. merging before i can stop myself";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
