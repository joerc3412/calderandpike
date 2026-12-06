// Render an HTML ad at exact Meta sizes with Playwright.
// Usage: node ads/render.mjs <template.html> [outDir] [name]
// Each size loads the page with ?f=<format> so the template can lay itself out per format.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { resolve, basename } from 'node:path';
import { mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const FORMATS = {
  square: { width: 1080, height: 1080, use: 'Feed 1:1' },
  portrait: { width: 1080, height: 1350, use: 'Feed 4:5' },
  story: { width: 1080, height: 1920, use: 'Stories and Reels 9:16' },
};

const [, , tpl, outDir = 'ads/out', name] = process.argv;
if (!tpl) { console.error('Usage: node ads/render.mjs <template.html> [outDir] [name]'); process.exit(1); }
const stem = name || basename(tpl, '.html');
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
for (const [f, { width, height }] of Object.entries(FORMATS)) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  const url = pathToFileURL(resolve(tpl)).href + '?f=' + f;
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const missing = await page.evaluate(() =>
    ['Libre Caslon Text', 'Public Sans'].filter((n) => !document.fonts.check(`16px "${n}"`)));
  if (missing.length) console.warn('Fonts not loaded:', missing.join(', '));
  const file = `${outDir}/${stem}-${f}-${width}x${height}.png`;
  await page.screenshot({ path: file, clip: { x: 0, y: 0, width, height } });
  console.log(file);
  await page.close();
}
await browser.close();
