import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const parts = [
  "Good morning. Your dreams have been archived, your blanket has resigned,",
  "and I accept no appeals.",
];
const line = parts.join(" ");

writeFileSync(`${outputDir}/entry.txt`, line);
console.log(line);
