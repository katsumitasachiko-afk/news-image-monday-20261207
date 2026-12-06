// Frozen Monday edition: source-local dates, reporting cutoff 6 Dec 17:24:06 UTC.
// Node 22 writes the bundled PNG offline; all reporting is in RESEARCH.md.
import { readFileSync, writeFileSync, mkdirSync, chmodSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { isAbsolute, join, resolve } from 'node:path';

const scriptDirectory = fileURLToPath(new URL('.', import.meta.url));
const bundledImage = new URL('./assets/entry.png', import.meta.url);
const configuredOutput = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const destinationDirectory = isAbsolute(configuredOutput)
  ? configuredOutput
  : resolve(scriptDirectory, configuredOutput);
const destination = join(destinationDirectory, 'entry.png');
const imageBytes = readFileSync(bundledImage);

const pngMagic = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
if (imageBytes.length < 45 || imageBytes.length > 1048576
    || !imageBytes.subarray(0, 8).equals(pngMagic)) {
  throw new Error('The bundled illustration must be a complete PNG of at most 1 MiB.');
}
if (imageBytes.readUInt32BE(8) !== 13
    || imageBytes.toString('ascii', 12, 16) !== 'IHDR'
    || imageBytes.readUInt32BE(16) !== 1024
    || imageBytes.readUInt32BE(20) !== 683
    || imageBytes[24] !== 8 || imageBytes[25] !== 2) {
  throw new Error('The news illustration must be a 1024 by 683 RGB PNG.');
}
const pngEnd = Buffer.from('0000000049454e44ae426082', 'hex');
if (!imageBytes.subarray(-12).equals(pngEnd)) {
  throw new Error('The bundled PNG is incomplete: its final IEND chunk is missing.');
}

mkdirSync(destinationDirectory, { recursive: true, mode: 0o755 });
writeFileSync(destination, imageBytes, { mode: 0o644 });
chmodSync(destination, 0o644);
if (!readFileSync(destination).equals(imageBytes)) {
  throw new Error('The written image differs from the bundled illustration.');
}
console.log(`Wrote entry.png: 1024x683, ${imageBytes.length} bytes`);
