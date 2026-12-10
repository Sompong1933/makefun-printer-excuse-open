// main.ts — writes the printer excuse to /output/entry.txt.
// Entry for make.fun bounty "The Printer Excuse Open".
// Run with Node 22: `node main.ts`
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const text = raw.trim();
const chars = [...text].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry.txt must be 1-160 characters, got ${chars}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry.txt must not be only white space");
}
if (text.includes("\n")) {
  throw new Error("entry.txt must be a single line");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
// Round-trip check: what the judge will read must be exactly what we wrote.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== text) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from entry.txt");
}
console.log(`Wrote /output/entry.txt (${chars} characters).`);
console.log(`Preview: ${text}`);
