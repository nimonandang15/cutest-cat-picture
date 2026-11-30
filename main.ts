// cutest-cat-picture — make.fun entry
// Writes one AI-generated picture of a cat, as endearing as possible,
// to /output/entry.png. Node 22, stdlib only, fully deterministic.
//
// The picture: a tiny cream kitten wearing a small handmade golden paper
// crown, peeking out of an oversized vintage floral teacup on a sunny
// windowsill, one little paw resting on the cup's rim, big amber eyes
// looking up at the camera. Warm golden-hour light, honey and cream tones,
// a cozy garden bokeh behind. Cuteness at a glance (the kitten's face and
// pose), a clear little story (a crowned kitten in a teacup), warm craft
// in light and colour, and a fresh angle on the familiar cat portrait.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE = join(dirname(fileURLToPath(import.meta.url)), "cat.png");
const OUTPUT = "/output/entry.png";

// The gate: a whole PNG or JPEG, at most 1 MiB and 1024 by 1024 pixels.
const MAX_BYTES = 1_048_576;
const MAX_DIM = 1024;

const bytes = readFileSync(SOURCE);
if (bytes.length > MAX_BYTES) {
  throw new Error(`cat.png is ${bytes.length} bytes, over the 1 MiB gate`);
}

// Verify it really is a PNG and read its dimensions from the IHDR chunk,
// so a corrupted or oversized image fails here instead of at the gate.
const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(PNG_SIG)) {
  throw new Error("cat.png is not a PNG (bad signature)");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > MAX_DIM || height > MAX_DIM) {
  throw new Error(`cat.png is ${width}x${height}, over the 1024x1024 gate`);
}

mkdirSync("/output", { recursive: true });
copyFileSync(SOURCE, OUTPUT);
const written = statSync(OUTPUT).size;
console.log(`wrote ${written}-byte entry to /output/entry.png`);
