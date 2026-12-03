import sharp from "sharp";
import { existsSync, statSync } from "node:fs";

// Edit this list: the PNG files you want to convert (they stay untouched).
const files = ["img5", "img7", "img6"];
const dir = "public/images";

for (const name of files) {
  const src = `${dir}/${name}.png`;
  const out = `${dir}/${name}.webp`;
  if (!existsSync(src)) {
    console.log(`skip  ${src} (not found)`);
    continue;
  }
  const info = await sharp(src)
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(out);
  const before = (statSync(src).size / 1024).toFixed(0);
  const after = (info.size / 1024).toFixed(0);
  console.log(`${name}: ${before} KB -> ${after} KB (${info.width}x${info.height})`);
}