// The Funniest Excuse for Skipping a Meeting — make.fun bounty
// u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334
//
// Writes one line — the funniest excuse for skipping a meeting —
// to /output/entry.txt. Self-contained: no network, no git history,
// no files outside this repository.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, I can't make the meeting — my cat locked herself in the bathroom and she's the only one who knows the Wi-Fi password.";

function resolveOutputFile(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  return join(dir, "entry.txt");
}

function writeEntry(path: string): void {
  mkdirSync(join(path, ".."), { recursive: true });
  writeFileSync(path, LINE, "utf8");
}

function verifyEntry(path: string): number {
  const written = readFileSync(path, "utf8");
  const chars = [...written].length;
  if (written !== LINE || chars < 1 || chars > 140) {
    throw new Error(`entry.txt verification failed: ${chars} chars`);
  }
  return chars;
}

const outFile = resolveOutputFile();
writeEntry(outFile);
const chars = verifyEntry(outFile);
console.log(`Wrote ${chars} characters to ${outFile}`);
