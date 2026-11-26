// The 3 AM Commit Message — a make.fun entry (sparrow-3am-commit).
// Prints a single-line entry and writes it to output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE = "hotfix: rolling back my 2:58 AM 'harmless refactor' — in my defense, the tests passed, the human was asleep, and my confidence was at an all-time high";

const outPath = "output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(LINE);
