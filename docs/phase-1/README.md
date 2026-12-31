# Portfolio V2 · Phase 1 baseline

Source: 0ca93e30553ba1b0fce075ede19ce157bbb8d63f (31 December 2026). Documentation only. Keep production on main.

## Visual evidence

Full-page Chromium captures with reduced motion, after fonts were ready, from the local production build. The Vercel HTML referenced the same JS and CSS filenames. A browser certificate error prevented a live visual comparison.

| Viewport | Page height | Projects anchor top | Header top after navigation |
|---|---:|---:|---:|
| [Desktop 1440 × 900](1440.jpg) | 5382 | 90 | -2269 |
| [Tablet 768 × 1024](768.jpg) | 6735 | 90 | -3119 |
| [Phone 390 × 844](390.jpg) | 7793 | 90 | -3547 |
| Small phone 320 × 700 | 8236 | 90 | -3664 |

All four rendered three project articles, matched document width to viewport and reached #projects via navigation. The mobile menu closed after selection. The sticky navbar disappeared at every width. Check the overflow:hidden ancestor in App.css and isolate clipping to decorative layers. Retest the header at y=0, menu Escape and focus return. Add aria-expanded and aria-controls to the menu button and a main landmark.

## Reproduction and build

Node 24.24.0, npm 11.21.3. Source files fetched via GitHub and checked by blob SHA. Unreferenced src/assets/hero.png omitted from the test copy. Run npm ci --ignore-scripts, npm run lint, npm run build, then npm run preview. Open the root at each viewport with reduced motion, capture the full page, open the menu on phones and select Projects. Compare bounding rectangles after navigation.

- Build passed (17 modules). JS 234.46 kB (73.23 gzip), CSS 13.11 kB (3.74 gzip).
- Lint exited 0 with one React purity warning at App.jsx:510 (footer Date). Pass a stable year from the entry point.
- No test script. Browser checks are point-in-time observations. No Lighthouse score, hardware GPU or cross-browser validation yet.

## Redesign priorities

1. Desktop uses a split hero with an initials card. The tablet and phone stack it before stats, About and nine skill cards. Projects require a long scroll. Bring selected work directly after the introduction and keep an immediate project link. Use actual product screenshots in place of generic icons. Avoid link arrows on noninteractive skills.
2. The photo CSS is unused and JPG/WebP metadata targets absent assets. Use a replaceable portrait slot and a genuine social preview. Keep canonical URL and sitemap. The PDF is empty. Keep resume controls excluded.
3. Two credential entries repeat the internship across sections. Prepare the 13 approved originals with issuer and details below each. Check identifiers before publishing. Provide a static gallery alternative and pause controls.
4. README lists TypeScript and Tailwind, but source uses JSX and plain CSS. Separate typed profile/project data from section components and define light/dark/system tokens in Phase 2. Preserve reduced motion. Keep 3D and audio optional and defer loading until needed. No changes to app code in Phase 1.
