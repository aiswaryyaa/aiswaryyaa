// Makes the small WebP copies that the site shows from each photo in photos/originals.
// Run it with `npm run photos` after adding or changing a photo. Sharp also drops
// hidden details such as the place a photo was taken.
import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const originals = "photos/originals";
const widths = [320, 640];

for (const file of await readdir(originals)) {
  if (file.startsWith(".")) continue;
  const name = path.parse(file).name;
  for (const width of widths) {
    const output = `photos/${name}-${width}.webp`;
    await sharp(path.join(originals, file)).rotate().resize({ width }).webp({ quality: 78 }).toFile(output);
    console.log(output);
  }
}
