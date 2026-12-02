// make.fun entry: Last Words at 1 Percent
// Writes the phone's last words, one line, to /output/entry.txt.
// Node 22, no dependencies, no network, deterministic output.
// The entry is written byte-for-byte with no trailing newline,
// so the file length equals the entry length exactly.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke turns on a concrete detail (47 open tabs) instead of
// a recycled charger gag, and the line stays short enough to read
// in one breath at 1 percent.
const MAX_CHARS = 200;

const entry: string =
  "Tell the group chat I loved them, and tell my owner the 47 open tabs were load-bearing, so this is technically their fault.";

if (entry.length === 0 || entry.length > MAX_CHARS) {
  throw new Error(`entry is ${entry.length} characters, limit is ${MAX_CHARS}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} characters to /output/entry.txt`);
