# Mohammad Sium — Portfolio

A designer-grade personal portfolio for **Mohammad Sium**, a full-stack engineer
and interface designer from Dhaka, Bangladesh.

Built with **React 19**, **Vite 8**, and **Framer Motion**, with Lenis smooth
scrolling, an editorial type system, CSS-drawn project posters, and accessible
project case-study dialogs.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. The intro loader is skipped during development when
the URL includes `?skipIntro=1`.

## Build

```bash
npm run build
npm run preview
```

The production bundle is written to `dist/`. Assets use relative paths
(`base: "./"`) so the site works from a GitHub Pages project subpath.

## Deploying to GitHub Pages

This repo includes `.github/workflows/deploy.yml`, which builds the site and
deploys `dist/` on every push to `main`.

One-time repository setting:

1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or run the workflow manually).

The live site is expected at:
`https://mdsium003.github.io/MyPortfolio/`

## Editing content

- `src/data/projects.js` — featured work, case-study copy, links, posters.
- `src/data/site.js` — navigation, social links, toolkit, education, email.
- `src/assets/` — portrait and project imagery.
- `public/Mohammad-Sium-CV.pdf` — the downloadable CV.
- `public/og.jpg` — 1200×630 social preview image.
- `src/styles/global.css` — design tokens, layout, and responsive rules.

## Notes

- Motion respects `prefers-reduced-motion`; Lenis and entrance animations are
  disabled for visitors who ask for reduced motion.
- The project dialog traps focus, closes on Escape or backdrop click, restores
  focus to the triggering project, and locks page scroll while open.
- Fonts (Instrument Serif, Inter Tight, JetBrains Mono) are loaded from Google
  Fonts.
