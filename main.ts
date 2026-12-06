// news-image-05dec: entry for make.fun "Sum up 5 December's world news in one image".
// The image is entry.png beside this file; the program copies it to
// /output/entry.png. Node 22, standard library only.
//
// Coordinator note: the image is a newspaper front page (masthead "THE WORLD
// IN ONE DAY", 6 panels, 5 Dec 2026); all text was drawn with Pillow so the
// spelling is exact — the entrypoint only copies the finished PNG.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const src = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
copyFileSync(src, join(outDir, 'entry.png'));

// Gate limits, checked locally so a bad image is caught before submit:
// whole PNG or JPEG, at most 1 MiB and 1024 by 1024 pixels.
const bytes = statSync(src).size;
const head = readFileSync(src).subarray(0, 32);
const isPng = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
if (!isPng && !isJpeg) console.error('entry.png is neither PNG nor JPEG');
if (bytes > 1048576) console.error(`entry.png is ${bytes} bytes, over the 1 MiB cap`);
if (isPng) {
  const w = head.readUInt32BE(16);
  const h = head.readUInt32BE(20);
  if (w > 1024 || h > 1024) console.error(`entry.png is ${w}x${h}, over the 1024x1024 cap`);
  else console.error(`entry.png OK: ${bytes} bytes, ${w}x${h}`);
}
