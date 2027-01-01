import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import manifest from '../data/images.json';
import imageLoader from './image-loader';

describe('imageLoader', () => {
  it('picks the smallest built width that covers the request, else the largest', () => {
    expect(imageLoader({ src: 'hyprland-desktop', width: 480 })).toBe('/img/hyprland-desktop-480.webp');
    expect(imageLoader({ src: 'hyprland-desktop', width: 500 })).toBe('/img/hyprland-desktop-828.webp');
    expect(imageLoader({ src: 'pull-up-summary', width: 1920 })).toBe('/img/pull-up-summary-1206.webp');
  });
  it('rejects names that are not in the manifest', () => {
    expect(() => imageLoader({ src: 'missing', width: 480 })).toThrow(/Unknown image/);
  });
  it('has every listed file on disk', () => {
    for (const [name, { widths }] of Object.entries(manifest)) {
      for (const w of widths) expect(existsSync(join(__dirname, '../public/img', `${name}-${w}.webp`)), `${name}-${w}`).toBe(true);
    }
  });
});
