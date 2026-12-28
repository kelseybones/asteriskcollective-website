// Builds the site into docs/. Run: node build.mjs
// With --preview it writes one self-contained page into preview/, with every page in it as a view.
import { readFileSync as read, writeFileSync as write, mkdirSync, cpSync, rmSync } from 'node:fs';
import { plate, bar, rest } from './src/art.mjs';

const SITE = 'https://asteriskcollective.co.uk/';
const EMAIL = 'hello@asteriskcollective.co.uk';
const INSTAGRAM = 'https://www.instagram.com/asterisk.collective/';

const PAGES = {
  home: ['Asterisk Collective, design studio', 'A one-woman design studio making apps, websites and the brands around them. See PlateIQ, BarbellIQ, Halfsun and Swung.'],
  plateiq: ['PlateIQ, by Asterisk Collective', 'Brand, app and website design for PlateIQ, a calorie and macro tracker for iPhone.'],
  barbelliq: ['BarbellIQ, by Asterisk Collective', 'Brand, app and website design for BarbellIQ, a strength training tracker for iPhone and Apple Watch.'],
  halfsun: ['Halfsun, by Asterisk Collective', 'Brand, app and website design for Halfsun, an iPhone app of small daily quests.'],
  swung: ['Swung, by Asterisk Collective', 'Brand and design system for Swung, a dating website and app.'],
};
const preview = process.argv.includes('--preview');
const out = preview ? 'preview' : 'docs';
const part = (name) => read(`src/${name}.html`, 'utf8').trim();

const fill = (html, root) => html
  .replace(/\{\{poster:([\w-]+)\}\}/g, (_, n) => read(`src/posters/${n}.html`, 'utf8').trim())
  .replaceAll('{{plate}}', plate()).replaceAll('{{bar}}', bar()).replaceAll('{{dots}}', rest())
  .replace(/\{\{at:(\w+)\}\}/g, (_, id) => preview ? `#${id}` : `${root}#${id}`)
  .replace(/\{\{svg:(\w+)\}\}/g, (_, n) => read(`src/svg/${n}.svg`, 'utf8').replace(/<metadata>[\s\S]*?<\/metadata>/, '').trim())
  .replace(/\{\{page:(\w+)\}\}/g, (_, n) => preview ? `#${n}` : n === 'home' ? (root || './') : `${root}${n}/`)
  .replaceAll('{{root}}', root).replaceAll('{{email}}', EMAIL).replaceAll('{{instagram}}', INSTAGRAM);

const head = (page, root) => {
  const [title, about] = PAGES[page], url = SITE + (page === 'home' ? '' : page + '/');
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${preview ? 'Asterisk Collective website' : title}</title>
${preview ? '<meta name="claude:search" content="Website for a one-woman design studio, with a home page and project pages for PlateIQ, BarbellIQ, Halfsun and Swung. Large Space Grotesk headline over four project panels, with rows of posters for each app. Also known as a studio portfolio or agency site.">' : `<meta name="description" content="${about}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${about}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="website">
<meta property="og:image" content="${SITE}images/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${root}apple-touch-icon.png">`}
<link rel="stylesheet" href="${root}css/site.css">
</head>`;
};
const page = (name, root) => `${head(name, root)}
<body data-page="${name}">
${fill(part('header'), root)}
<main id="main">
${preview ? Object.keys(PAGES).map((p) => `<div data-view="${p}"${p === 'home' ? '' : ' hidden'}>\n${fill(part('pages/' + p), root)}\n</div>`).join('\n') : fill(part('pages/' + name), root)}
</main>
${fill(part('footer'), root)}
<script src="${root}js/site.js"></script>
</body>
</html>
`;

rmSync(out, { recursive: true, force: true });
cpSync('public', out, { recursive: true });
if (preview) rmSync(`${out}/CNAME`);
for (const d of ['css', 'js']) mkdirSync(`${out}/${d}`, { recursive: true });
const css = read('src/site.css', 'utf8');
// The preview carries its fonts inside the stylesheet, so they load wherever it is hosted
write(`${out}/css/site.css`, preview ? css.replace(/url\("\.\.\/(fonts\/[^"]+)"\)/g, (_, f) => `url("data:font/woff2;base64,${read('public/' + f, 'base64')}")`) : css);
cpSync('src/site.js', `${out}/js/site.js`);
write(`${out}/index.html`, page('home', ''));
if (!preview) {
  for (const p of Object.keys(PAGES).slice(1)) { mkdirSync(`${out}/${p}`, { recursive: true }); write(`${out}/${p}/index.html`, page(p, '../')); }
  write(`${out}/404.html`, page('home', '/').replace(/<main id="main">[\s\S]*<\/main>/, `<main id="main"><section class="lost"><h1>Lost</h1><p>There’s no page here. <a href="/">Go to the home page</a></p></section></main>`).replace(/<link rel="canonical".*\n/, '<meta name="robots" content="noindex">\n'));
  write(`${out}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(PAGES).map((p) => `<url><loc>${SITE}${p === 'home' ? '' : p + '/'}</loc></url>`).join('\n')}\n</urlset>\n`);
  write(`${out}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
  write(`${out}/.nojekyll`, '');
}
console.log('Built', out);
