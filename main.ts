// One-Line Language Roast — writes the winning roast line to entry.txt.
// Deterministic, no network, no input files. Gate: 1-160 chars, single line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function buildEntry(): string {
  // Meta/title-as-entry + closing reversal: Haskell turns the roast back
  // on the roaster and files it away as a failed proof.
  return "One-Line Language Roast: I told Haskell to roast itself, and it proved my joke mathematically incorrect, then filed it under 'does not compile'.";
}

const MIN_CHARS = 1;
const MAX_CHARS = 160;

function validateEntry(line: string): number {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  return chars;
}

function main(): void {
  const line = buildEntry();
  const chars = validateEntry(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, line, "utf8");
  console.log(`wrote ${chars} chars to ${outPath}`);
}

main();
