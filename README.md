# Srikar A V R: portfolio

Static portfolio for Srikar A V R (Assistant Professor, Department of Design, IIT Hyderabad).
React + Vite, prerendered to plain HTML per page.

## Commands

```bash
npm run dev       # local dev server
npm run build     # client build + prerender every page into dist/
npm run validate  # HTML conformance check on dist/ (run after build)
npm run assets    # regenerate photos (WebP/JPEG), og.png and favicons from assets-src/
```

## Where things live

- `src/data/content.js`: every fact on the site, with its public source. Edit content here only.
- `src/routes.js`: page list, titles, descriptions, Open Graph tags, JSON-LD.
- `scripts/prerender.mjs`: writes `dist/<page>/index.html`, `404.html`, `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`.
- `src/components/Plate.jsx`: the line drawings used as project images.

## Before going live

Set the real domain: `VITE_SITE_URL=https://your-domain npm run build` (defaults to `https://profsrikar.vercel.app`).
It is used for canonical URLs, the sitemap, Open Graph and structured data.
