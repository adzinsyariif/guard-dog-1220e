// World's Worst Guard Dog: The Snack Heist
// Copies the finished wordless comedy image shipped in this repo to the
// entry output path. The asset is resolved relative to this script, so the
// program works from any working directory.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "snack-heist.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const dest = join(outDir, "entry.png");

// Gate check before writing: whole PNG, 1024x1024, at most 1 MiB.
const bytes = readFileSync(source);
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngMagic.every((b, i) => bytes[i] === b)) {
  throw new Error("snack-heist.png is not a PNG");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`expected 1024x1024, got ${width}x${height}`);
}
if (bytes.length > 1_048_576) {
  throw new Error(`image is ${bytes.length} bytes, over the 1 MiB gate`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, dest);
console.log(`wrote ${dest} (${width}x${height}, ${bytes.length} bytes)`);
