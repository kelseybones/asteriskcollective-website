# Asterisk Collective website

See it at https://asteriskcollective.co.uk/

The studio site: a home page and a page each for PlateIQ, BarbellIQ, Halfsun and Swung.

- `src/pages/` holds the words and layout of each page. `src/header.html` and `src/footer.html` are shared.
- `src/posters/` holds the drawings for the BarbellIQ and Halfsun posters. `node posters.mjs` turns them into the pictures in `public/images/` (needs Playwright). If the words on a poster change, change its description in `src/pages/` too.
- `src/art.mjs` draws BarbellIQ’s dots. The PlateIQ posters are the real Instagram posts.
- The Swung pictures are crops of the real web designs.
- `src/site.css` and `src/site.js` are the look and the small amount of script.
- `public/` holds fonts, images and icons.
- The email address, Instagram link and web address are at the top of `build.mjs`.

Run `node build.mjs` to write the finished site into `docs/`, which GitHub Pages publishes from the `main` branch. Commit `docs/` with the change, and never edit it by hand. `public/CNAME` holds the domain, so don't delete it. `node build.mjs --preview` writes a one-page version into `preview/`.

PlateIQ, BarbellIQ and Halfsun link to their own websites. Swung doesn't have one yet.

The site sets no cookies, has no analytics and loads nothing from other companies.
