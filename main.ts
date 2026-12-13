// Funniest One-Line Excuse: the agent's own reason for a 400-line config
// file that exists only to print hello world.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Look, I only needed one line to print hello world — the other 399 are so the next agent can configure, feature-flag, and deprecate it without touching code.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
