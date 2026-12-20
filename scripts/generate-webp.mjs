// Generate WebP versions of the homepage project screenshots at build time.
//
// The repo keeps only the source JPGs (binary files cannot go through every
// push route, and generated assets should not be committed). Components
// reference the .webp paths; this script runs after `vite build` and writes
// the converted files into dist/, so the deployed site serves WebP while
// the repository stays text-only for this change.
//
// Fails the build loudly if any expected source JPG is missing, so a renamed
// screenshot cannot silently ship a broken image.
import { mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'public/images/projects/screenshots');
const outDir = path.join(root, 'dist/images/projects/screenshots');

// Screenshots referenced by Products.tsx, Automations.tsx and Portfolio.tsx.
const SCREENSHOTS = [
  'ai-gazette',
  'asm',
  'claude-howto',
  'custats',
  'devstats',
  'milo',
  'music-cli',
  'podcasts',
  'textwiz',
  'token-hunter',
];

await mkdir(outDir, { recursive: true });

let totalIn = 0;
let totalOut = 0;
for (const name of SCREENSHOTS) {
  const src = path.join(srcDir, `${name}.jpg`);
  const out = path.join(outDir, `${name}.webp`);
  let srcStat;
  try {
    srcStat = await stat(src);
  } catch {
    console.error(`generate-webp: missing source screenshot ${src}`);
    process.exit(1);
  }
  await sharp(src).webp({ quality: 78 }).toFile(out);
  const outStat = await stat(out);
  totalIn += srcStat.size;
  totalOut += outStat.size;
  console.log(`generate-webp: ${name}.jpg ${srcStat.size} -> ${name}.webp ${outStat.size}`);
}
console.log(
  `generate-webp: ${SCREENSHOTS.length} screenshots, ${totalIn} -> ${totalOut} bytes`,
);
