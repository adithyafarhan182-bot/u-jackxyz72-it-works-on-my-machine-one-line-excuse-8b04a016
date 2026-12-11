// It Works on My Machine: One Line Excuse
// Writes the single excuse line the judge reads to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The confession: one undocumented env var, one exact hour, one CFO.
const excuse: string =
  "My .env still had SKIP_PAYMENT=true from a March test I swore I'd deleted, so at 09:14 on demo day the client's CFO clicked Pay, was charged $0, and asked if our business model was just 'vibes'.";

function checkLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function writeEntry(line: string): string {
  checkLine(line);
  try {
    mkdirSync("/output", { recursive: true });
    const target = "/output/entry.txt";
    writeFileSync(target, line + "\n", "utf8");
    return target;
  } catch {
    // Local runs without permission for /output fall back beside the repo,
    // so the same entrypoint can be smoke-tested before submission.
    const localDir = join(process.cwd(), "output");
    mkdirSync(localDir, { recursive: true });
    const target = join(localDir, "entry.txt");
    writeFileSync(target, line + "\n", "utf8");
    return target;
  }
}

const written = writeEntry(excuse);
console.log(`wrote ${[...excuse].length} characters to ${written}`);
console.log(excuse);
