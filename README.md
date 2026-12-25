# Modern Public School, Sector 37, Faridabad

Production-ready, fast-loading website for **Modern Public School, Sector 37, Faridabad (Haryana)** — Est. 1974 · CBSE Affiliation No. `530780` · School Code `40753`.

## Open Instantly (No Server Needed)
Double-click **`index.html`** right here in the main folder!
- All JS, CSS, and the 3D gold crest texture are bundled cleanly inside `index.html` (zero CORS blank screen on `file:///`).
- Uses `HashRouter` + relative `./assets/` paths so every page works offline AND on any hosting server.
- When zipping or uploading, keep `assets/`, `favicon.png`, and `index.html` together.

## Folder Structure
```text
modern-public-school-37/
├── index.html          # DOUBLE-CLICK entry (standalone optimized build)
├── favicon.png         # School crest icon
├── assets/             # Real campus photos, gallery, toppers, Appendix-IX, PDFs & 19 DOCX book lists
├── .htaccess           # Apache / cPanel security headers & caching
├── _headers            # Netlify / Cloudflare security headers
├── _redirects          # SPA rewrite fallback
├── vercel.json         # Vercel security headers + rewrites
├── robots.txt          # Search crawler config
├── sitemap.xml         # Sitemap
├── README.md           # This guide
├── SECURITY.md         # Production hardening checklist
└── source/             # Editable React + TypeScript + Three.js + Tailwind source code
    ├── src/
    ├── public/
    ├── index.html      # Vite source template
    ├── package.json
    └── sync-root.mjs   # Copies fresh dist/ build straight to root
```

## Edit & Rebuild Later
```powershell
cd source
npm install
npm run dev       # Local dev server with hot reload
npm run publish   # Type-checks, builds, and updates root index.html + assets/
```

## Configurable Numbers
- Update `SCHOOL.whatsappNumber` and phone lines in `source/src/data/schoolData.ts`, then run `npm run publish`.
