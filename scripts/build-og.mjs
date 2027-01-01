#!/usr/bin/env node
/**
 * Builds the 1200 × 630 link-preview cards in public/og/ from the built site's own fonts, colors
 * and screenshots.
 *
 *   npm run build && npm run og
 *
 * The JPEGs are committed; rerun this only when a card's text or picture changes.
 * Set PW_CHROMIUM to use a specific Chromium binary.
 */
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { startStaticServer } from './static-server.mjs';

const repo = new URL('..', import.meta.url).pathname;
const out = join(repo, 'out');
const target = join(repo, 'public/og');
if (!existsSync(out)) { console.error('Build first: npm run build'); process.exit(1); }

const phones = ['pull-up-live-drive', 'pull-up-summary', 'pull-up-meets'];
const cards = {
  default: { title: 'Aarav Jit', text: 'Cybersecurity student looking for a first role in IT support, systems, security or software.', images: ['hyprland-terminal'], width: 560 },
  'asrock-rock-digital-linux': { title: 'Rock Digital Linux Driver', text: 'An unofficial driver that puts the CPU temperature on a liquid cooler’s USB display.', figure: '/', selector: '.flow-compact .flow-steps', width: 400 },
  'aarav-hyprland': { title: 'Aarav Hyprland', text: 'A Linux desktop installer that detects the hardware, checks the config and backs up first.', images: ['hyprland-desktop'], width: 600 },
  'pull-up': { title: 'Pull Up', text: 'A native iOS app whose privacy rules are enforced and tested in the database.', images: phones, width: 640 },
  roadping: { title: 'RoadPing', text: 'Push-to-talk for nearby drivers. The server returns distance bands, not positions.', figure: '/projects/roadping/', width: 580 },
  pathway: { title: 'Pathway', text: 'Resume tailoring that treats the model’s output as untrusted input.', images: ['pathway-landing'], width: 600 },
  wrenchai: { title: 'WrenchAI', text: 'A live study platform for aviation-maintenance students, built on Base44.', images: ['wrenchai-landing'], width: 600 },
};

const { origin, close } = await startStaticServer(out);
let browser;
try {
  browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
  mkdirSync(target, { recursive: true });
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'dark', reducedMotion: 'reduce' });
  for (const [name, card] of Object.entries(cards)) {
    await page.goto(`${origin}${card.figure ?? '/'}`, { waitUntil: 'networkidle' });
    await page.evaluate(({ card, name }) => {
      const picture = card.figure
        ? document.querySelector(card.selector ?? '.bands').outerHTML
        : card.images.map((src) => `<img src="/img/${src}-${card.images.length > 1 ? 480 : 1280}.webp" alt="" onerror="this.onerror=null;this.src='/img/${src}-828.webp'">`).join('');
      document.body.innerHTML = `<div id="og"><div><h1>${card.title}</h1><p>${card.text}</p><p class="by">${name === 'default' ? 'aaravjit.github.io' : 'Case study by Aarav Jit'}</p></div><div class="pic${card.images?.length > 1 ? ' many' : ''}">${picture}</div></div>`;
      const style = document.createElement('style');
      style.textContent = `
        html { font-size: 16px !important; }
        #og { position: fixed; inset: 0; display: grid; grid-template-columns: 1fr ${card.width}px; gap: 48px; align-items: center; padding: 56px; background: var(--bg); }
        #og h1 { font-size: 74px; line-height: 0.98; letter-spacing: -0.025em; font-stretch: 116%; }
        #og p { font-size: 27px; line-height: 1.32; color: var(--ink-2); margin-top: 24px; text-wrap: balance; }
        #og .by { color: var(--accent); font-size: 22px; }
        #og .pic img { width: 100%; border: 1px solid var(--line-strong); border-radius: 8px; }
        #og .flow-steps { zoom: 0.86; }
        #og .many { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
        #og .many img { border-radius: 18px; }`;
      document.head.append(style);
    }, { card, name });
    await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
    await page.screenshot({ path: join(target, `${name}.jpg`), type: 'jpeg', quality: 86 });
    console.log(`og: ${name}.jpg`);
  }
} finally {
  await browser?.close().catch(() => {});
  await close();
}
