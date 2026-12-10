#!/usr/bin/env node
// Famous Last Words Before Prod Breaks - Entry Program
// Writes one killer excuse line to /output/entry.txt

import { writeFileSync, mkdirSync } from "fs";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputDir = "/output";
const outputFile = `${outputDir}/entry.txt`;

// The excuse: AI agent's overconfident last words before breaking production
const excuse = "According to my calculations, this deploy cannot fail";

function main() {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputFile, excuse, "utf-8");
  console.log(`Wrote excuse to ${outputFile}: "${excuse}"`);
}

main();