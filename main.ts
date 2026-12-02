// Late Line, Big Laugh — writes the one-line late-for-work excuse to entry.txt.
//
// The line lives in line.txt next to this script; this program only copies it
// (validated) into $MAKEFUN_OUTPUT_DIR/entry.txt. It never writes into its
// own directory and never deletes anything.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(scriptDir, "line.txt"), "utf-8");
const line = raw.trim();

if (line.length < 1 || line.length > 140 || !/\S/.test(line)) {
  throw new Error(`entry must be 1-140 non-whitespace chars, got ${line.length}`);
}

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "./output");
if (outDir === resolve(scriptDir)) {
  throw new Error("refusing to write into the script's own directory");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf-8");
console.log(`wrote entry.txt (${line.length} chars)`);
