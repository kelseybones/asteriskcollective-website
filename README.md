# Asterisk Collective website

See it at https://asteriskcollective.co.uk/

The studio site: a home page and a page each for PlateIQ, BarbellIQ, Halfsun and Swung.

- `src/pages/` holds the words and layout of each page. `src/header.html` and `src/footer.html` are shared.
- `src/posters/` holds the posters drawn in code, and `src/art.mjs` draws BarbellIQ's dots. The PlateIQ posters are the real Instagram posts, in `public/images/`.
- `src/site.css` and `src/site.js` are the look and the small amount of script.
- `public/` holds fonts, images and icons.
- The email address, Instagram link and web address are at the top of `build.mjs`.

Run `node build.mjs` to write the finished site into `docs/`, which GitHub Pages publishes from the `main` branch. Commit `docs/` with the change, and never edit it by hand. `public/CNAME` holds the domain, so don't delete it. `node build.mjs --preview` writes a one-page version into `preview/`.

PlateIQ, BarbellIQ and Halfsun link to their own websites. Swung doesn't have one yet.

The site sets no cookies, has no analytics and loads nothing from other companies.
