// Funniest One-Line World Prediction for 2030
// Deterministic entry writer: one plain-text line, 1-180 characters.
// Three priced beats: subscription dreams, Roomba pet rent, offline luxury.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "By 2030, $12/month buys ad-free dreams, your landlord charges $75 pet rent for your Roomba, and going offline costs $299 as a luxury weekend.";

if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry length ${entry.length} outside 1-180 gate`);
}
if (!entry.trim()) {
  throw new Error("entry is only whitespace");
}
if (/[\r\n]/.test(entry)) {
  throw new Error("entry must be a single line");
}
if (entry !== entry.trim() || /\t/.test(entry) || / {2,}/.test(entry)) {
  throw new Error("entry must have no leading/trailing whitespace, tabs, or double spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
