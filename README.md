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
npx playwright install chromium
npm run test:e2e
```

The build runs TypeScript checks first. Browser tests serve the current build on port 4192. Set `CHROMIUM_PATH` to use an existing Chromium executable.
