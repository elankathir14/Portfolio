# Elankathir K – Portfolio

Welcome to my personal portfolio! 🚀

I'm a **B.Tech Artificial Intelligence & Data Science student** passionate about building innovative web applications and AI-powered solutions.

### 🌐 Live Portfolio
[Visit My Portfolio](https://elankathir-portfolio.vercel.app/)

### 🛠️ Technologies
- React.js
- TypeScript
- HTML & CSS
- JavaScript
- Tailwind CSS
- Git & GitHub

### 📂 Featured Projects
- AquaTrace AI – Marine Plastic Pollution Tracking System
- BriefReady AI – Project brief analysis
- GatePool – Shared campus delivery prototype
- Vehicle Service Booking System
- TaskFlow – Task Management Application

### 📫 Connect With Me
- [LinkedIn](https://linkedin.com/in/elankathir-k-38bb013b1/)
- [GitHub](https://github.com/elankathir14)
- [LeetCode](https://leetcode.com/u/Elankathir14/)

---

⭐ Thanks for visiting my portfolio repository!

## Portfolio V2 development

Use the `portfolio-v2` branch. See the [original visual baseline](docs/phase-1/README.md) for comparison.

With Node.js 22.12+ and npm, run `npm ci` and `npm run dev`. The app uses React, TypeScript, Vite and Tailwind CSS. Edit portfolio data in `src/data/portfolio.ts`, sections in `src/sections` and navigation in `src/components`. Theme tokens live in `src/index.css`. The initial theme is applied in `index.html` before React loads.

### Local checks

```sh
npm run lint
npm test
npm run build
npx playwright install chromium firefox webkit
npm run test:e2e
```

The build runs TypeScript checks first. Browser tests serve the current build on port 4192. Set `CHROMIUM_PATH` to use an existing Chromium executable.

## Phase 3 intro

The first visit in a tab opens a native dialog. Choose Enter with sound for a spoken greeting and looping ambient track, or Skip intro (Escape) for silence. Music can be paused and resumed on the page. Reloads in the same session and direct section links bypass the intro. Open the root URL in a fresh private window to replay it.

The 3D ribbon uses perspective projection on a 2D canvas. Reduced motion renders a still frame. Audio files in `public/audio` are compressed exports of an original instrumental and synthetic English greeting generated with Sound. Neither file needs an external service at runtime.

## Phase 4 hero

The circular EK mark in the header reserves space for a portrait. To replace it, add a square photo at `public/portrait.webp` and set `portraitUrl` in `src/components/Portrait.tsx` to `"/portrait.webp"`. The initials remain available if the file fails to load.

The AquaTrace illustration is a stylized wave, not measured pollution data. Pointer movement tilts the SVG. The skills strip pauses on hover or by button. With reduced motion enabled, all skills appear as a static list and the hero and section transitions are disabled.

## Phase 5 profile

Edit degree details, timeline entries and skill groups in `src/data/profile.ts`. The stats use the featured project count and count each skill name once across groups. Project references use the stable IDs in `src/data/portfolio.ts`. The About illustration is a conceptual hotspot map.

Run the local checks above after editing content. Profile tests cover project references, keyboard interaction, mobile timeline navigation, and the counters with motion enabled and disabled.

## Phase 6 project showcase

Keep project IDs stable in `src/data/portfolio.ts` because About and Skills link to those anchors. Projects provide a category, stack, case study and GitHub URL. Only add a demo when the public destination has been checked. Label sample or simulated workflows explicitly.

The SVG previews in `src/sections/ProjectPreview.tsx` are custom illustrations. They load locally without contacting the demos. Project tests cover filtering, anchor restoration, keyboard disclosure, motion preferences and link destinations. They do not make requests to third-party hosts.

## Phase 7 gallery and Curiosity Lab

The gallery follows the array in `src/data/certificates.ts`. Keep each record's ID paired with its WebP file under `public/certificates`. The viewer supports arrow keys, zoom, and Escape. Reduced motion starts the gallery paused. Curiosity Lab ties each question to a project ID and offers a compact list on mobile.

## Phase 8 search and contact

The canonical URL, structured profile, social metadata, robots file and sitemap use the same production domain. Update them together if the domain changes. The share image is `public/portfolio.jpg`. The copy button keeps the email address selectable when clipboard access fails.

## Phase 9 browser checks

Playwright runs on Chromium, Firefox and WebKit by default. Install the platform dependencies for the browsers on the test machine. Use `npm run test:e2e -- --project=chromium` for a quick check after building. The gallery tests exercise the 13 images, zoom, keyboard navigation, automatic rotation, pause and simulated swipe events.

## Phase 10 release

Run the local checks above from a clean install. Then run `node scripts/verify-release.mjs` to check the built HTML and linked files. Review the Vercel preview statuses on the pull request. Merge the tested revision into main only after production approval. Confirm both Vercel integrations report success on the merge commit. Run `node scripts/verify-release.mjs --live` against the public domain and check the intro and certificate viewer. For rollback, use the previous successful production deployment and review a revert of the release pull request.
