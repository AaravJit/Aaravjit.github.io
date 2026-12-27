import manifest from '../data/images.json';

export type ImageName = keyof typeof manifest;

/**
 * next/image loader for a static host: `src` is a name from data/images.json and the result is
 * the smallest pre-built width that covers the requested one (scripts/add-image.mjs writes them).
 */
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  const image = manifest[src as ImageName];
  if (!image) throw new Error(`Unknown image "${src}". Add it with scripts/add-image.mjs.`);
  const chosen = image.widths.find((w) => w >= width) ?? image.widths[image.widths.length - 1];
  return `/img/${src}-${chosen}.webp`;
}
