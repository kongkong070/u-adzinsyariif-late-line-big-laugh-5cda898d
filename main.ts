// Late Line, Big Laugh — one funny excuse for being late to work.
// Writes the entry line to /output/entry.txt (OUTPUT_DIR override for local runs).

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — my alarm went off, I negotiated with it, and it gave me two more hours.";

function validate(line: string): void {
  // Gate: UTF-8 text of 1 to 140 characters, not only whitespace, one line.
  const chars = [...line];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function clearChildren(dir: string): void {
  // Never remove the output directory itself: the grader mounts it.
  mkdirSync(dir, { recursive: true });
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  clearChildren(outDir);
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
