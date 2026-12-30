import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entries = await readdir(inputDir);
const inputFile = entries.find((name) => name.endsWith(".in"));

if (!inputFile) {
  throw new Error(`No .in file found in ${inputDir}`);
}

const data = await readFile(join(inputDir, inputFile));

const swapped = Buffer.from(
  data.map((byte) => {
    if (byte >= 0x41 && byte <= 0x5a) return byte | 0x20; // A-Z -> a-z
    if (byte >= 0x61 && byte <= 0x7a) return byte & ~0x20; // a-z -> A-Z
    return byte;
  }),
);

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, inputFile.replace(/\.in$/, ".out")), swapped);
