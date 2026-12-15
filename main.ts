import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const parts = [
  "Good morning. Your dreams have been archived,",
  "your blanket has resigned,",
];
const setup = parts.join(" ");
const payoff = "and I accept no appeals.";
const line = [setup, payoff].join(" ");

writeFileSync(`${outputDir}/entry.txt`, line);
console.log(line);
