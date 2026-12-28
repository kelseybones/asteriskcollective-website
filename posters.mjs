// Turns the drawings in src/posters/ into pictures in public/images/. Run: node posters.mjs
// They are pictures so that wider text spacing or bigger text can't break them. Each page describes them in words.
import { readFileSync as read, writeFileSync as write, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { bar, rest } from './src/art.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const base = new URL('./', import.meta.url).href;
const css = (read('src/site.css', 'utf8') + read('src/posters/posters.css', 'utf8')).replaceAll('../fonts/', `${base}public/fonts/`).replaceAll('../images/', `${base}public/images/`);
const names = readdirSync('src/posters').filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5));

const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 500, height: 625 }, deviceScaleFactor: 2.8 });
await tab.goto(`${base}README.md`); // a page on disk, so the fonts and images on disk can load
for (const name of names) {
  const art = read(`src/posters/${name}.html`, 'utf8').replaceAll('{{root}}', `${base}public/`).replaceAll('{{bar}}', bar()).replaceAll('{{dots}}', rest());
  await tab.setContent(`<style>${css}.p{width:500px;border-radius:0}</style>${art}`);
  await tab.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
  const png = await tab.locator('.p').screenshot();
  const webp = await tab.evaluate(async (data) => {
    const img = new Image(); img.src = data; await img.decode();
    const c = document.createElement('canvas'); c.width = 1400; c.height = 1750;
    c.getContext('2d').drawImage(img, 0, 0, 1400, 1750);
    return c.toDataURL('image/webp', .92).split(',')[1];
  }, `data:image/png;base64,${png.toString('base64')}`);
  write(`public/images/poster-${name}.webp`, Buffer.from(webp, 'base64'));
}
await browser.close();
console.log('Drew', names.join(', '));
