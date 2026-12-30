import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function flipCase(value: number): number {
  if (value >= 0x41 && value <= 0x5a) return value | 0x20; // uppercase -> lowercase
  if (value >= 0x61 && value <= 0x7a) return value & ~0x20; // lowercase -> uppercase
  return value;
}

const entries = await readdir(inputDir);
const inputFile = entries.find((name) => name.endsWith(".in"));

if (!inputFile) {
  throw new Error(`No .in file found in ${inputDir}`);
}

const data = await readFile(join(inputDir, inputFile));

const swapped = Buffer.from(data.map(flipCase));

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, inputFile.replace(/\.in$/, ".out")), swapped);
