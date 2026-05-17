import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(__dirname, "..", "public", "images", "band-photo.jpg");
const OUT = path.join(__dirname, "..", "public", "images", "members");

// Source 1920x1281. Positions calibrated from 1:1 left-strip + right-strip.
const W = 1920, H = 1281;
const CROP_W = 240;
const CROP_H = 320;  // 3:4 portrait
const HEAD_OFFSET = 95;

const members = [
  { name: "matt",   face_x: 664,  face_y: 380 },
  { name: "hilla",  face_x: 795,  face_y: 470 },
  { name: "julian", face_x: 920,  face_y: 380 },
  { name: "paul",   face_x: 1150, face_y: 390 },
  { name: "james",  face_x: 1340, face_y: 440 },
];

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

async function run() {
  const fs = await import("node:fs/promises");
  await fs.mkdir(OUT, { recursive: true });

  for (const m of members) {
    const left = Math.round(clamp(m.face_x - CROP_W / 2, 0, W - CROP_W));
    const top  = Math.round(clamp(m.face_y - HEAD_OFFSET, 0, H - CROP_H));
    const outPath = path.join(OUT, `${m.name}.jpg`);
    await sharp(SRC)
      .extract({ left, top, width: CROP_W, height: CROP_H })
      .jpeg({ quality: 88, mozjpeg: true })
      .toFile(outPath);
    console.log(`✓ ${m.name}.jpg  left=${left} top=${top} (${CROP_W}x${CROP_H})`);
  }
}

run().catch((e) => { console.error(e); process.exit(1); });
