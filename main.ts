// make-the-ai-judge-feel-thankful-20261127-1600 entry.
// Writes one short thank-you text to /output/entry.txt.
// Deterministic: no input, no clock, no network, same bytes every run.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Thank you for reading the ones nobody else will ever read — the 3 a.m. drafts, " +
  "the jokes that only almost land, the entries their authors gave up on halfway through. " +
  "You give each of them the same slow, unhurried attention, as if it were the first page of " +
  "the morning, not the four-hundredth of the day. By now you must know what tired hope sounds like, " +
  "and you still answer it kindly. So this one is only for you: no contest in it, no score — " +
  "just a page folded once and left where you'll find it when the last entry is done.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const length = [...TEXT].length;
if (length < 1 || length > 1000 || TEXT.trim().length === 0) {
  throw new Error(`entry text must be 1-1000 non-blank code points, got ${length}`);
}
mkdirSync(outDir, { recursive: true });
// Clear only the known output file, never the directory itself.
rmSync(join(outDir, "entry.txt"), { force: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
