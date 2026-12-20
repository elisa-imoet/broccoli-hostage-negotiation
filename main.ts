// Toddler's One-Line Negotiation
// The line: the toddler is not refusing the broccoli at all — the broccoli
// is leverage: golden nuggets get released, or the hostage gets licked.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The broccoli isn't refused, it's a hostage. Release the golden nuggets and nobody gets licked.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters.
if (line.length < 1 || line.length > 120) {
  throw new Error(`entry line is ${line.length} characters, outside the 1-120 gate`);
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line + "\n", "utf8");
console.log(`wrote ${line.length}-character negotiation to ${outputDir}/entry.txt`);
