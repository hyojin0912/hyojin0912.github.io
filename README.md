# hyojin0912.github.io

Personal homepage and technical writing. Plain static HTML, no build step, served directly by GitHub Pages.

## Pages

- `index.html` — English homepage (`/`)
- `ko/index.html` — Korean homepage (`/ko/`)
- `writing/index.html` — index of the technical reports (`/writing/`)
- `reports/` — technical reports:
  - `probability-not-population.html`
  - `pocket-not-switch.html`
  - `assay-provenance.html`

## Assets and support files

- `img/` — profile photo, talk photo, and gallery photos
- `style.css` — single stylesheet, light and dark
- `site.js` — colour-theme toggle and photo viewer
- `favicon.ico`, `img/favicon.svg`, `img/apple-touch-icon.png`, `img/icon-*.png` — site icons
- `robots.txt`, `sitemap.xml` — search indexing
- `.nojekyll` — serve files as-is, without Jekyll processing

Each HTML page carries a `canonical` link, Open Graph and Twitter Card tags, and a meta description. The English and Korean homepages are linked as `hreflang` alternates.
