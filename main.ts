// make.fun entry: Funniest Late Excuse: One Sentence, Judged
// Writes one sentence (1-199 characters) to /output/entry.txt. No dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late, I held the lobby door for one jogger at 8:52 and she turned out to be the front of the Boston Marathon.";

const outDir = process.env.OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // the directory already exists or is provided by the runner
}
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
