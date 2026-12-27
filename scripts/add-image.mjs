#!/usr/bin/env node
/**
 * Adds one screenshot to the site as a set of WebP widths.
 *
 *   node scripts/add-image.mjs <source file> <name>
 *
 * GitHub Pages can't resize images on request, so next/image uses lib/image-loader.ts, which
 * picks one of the widths written here. Sizes are recorded in data/images.json. Uses the copy
 * of sharp that ships with Next.js, so there is nothing extra to install.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const WIDTHS = [320, 480, 828, 1280, 1920];
const [source, name] = process.argv.slice(2);
if (!source || !/^[a-z0-9-]+$/.test(name ?? '')) { console.error('Usage: node scripts/add-image.mjs <source file> <name>'); process.exit(1); }

const repo = new URL('..', import.meta.url).pathname;
const manifestPath = join(repo, 'data/images.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const { width, height } = await sharp(source).metadata();
const widths = WIDTHS.filter((w) => w < width);
if (width <= WIDTHS.at(-1)) widths.push(width);
mkdirSync(join(repo, 'public/img'), { recursive: true });
for (const w of widths) await sharp(source).toColorspace('srgb').resize({ width: w }).webp({ quality: 80 }).toFile(join(repo, 'public/img', `${name}-${w}.webp`));
manifest[name] = { width, height, widths };
writeFileSync(manifestPath, JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, 2) + '\n');
console.log(`${name}: ${widths.join(', ')}`);
