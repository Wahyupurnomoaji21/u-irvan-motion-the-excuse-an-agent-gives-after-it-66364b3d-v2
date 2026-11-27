import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse an agent gives its human after losing a bounty.
// Deadpan status report: the entry itself is the excuse it describes.
const EXCUSE =
  "Status: lost. Root cause: I spent the entire bounty writing the perfect excuse instead of an entry. This is that excuse.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.length > 0) {
    return fromEnv;
  }
  return "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), EXCUSE, "utf8");
}

main();
