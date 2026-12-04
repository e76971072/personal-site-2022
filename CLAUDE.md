# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Kevin Nguyen's portfolio site (kevindream.me): a React 18 + React Router 7 single-page app built with Vite and
deployed to GitHub Pages. Requires Node ≥ 22.12 (`.nvmrc`). On this machine Node 22 is a keg-only Homebrew install,
so prefix commands with `PATH=/opt/homebrew/opt/node@22/bin:$PATH` if `node -v` isn't 22.

## Commands

```bash
npm run dev                      # dev server, http://localhost:5173
npm run lint                     # ESLint 9 flat config (eslint.config.js)
npm test                         # Vitest + Testing Library (jsdom)
npx vitest run -t "projects"     # run a single test by name
npm run build                    # dist/, plus dist/404.html copy for SPA deep links on GitHub Pages
npm run preview                  # serve dist/
```

ESLint must stay on v9: `eslint-plugin-react` doesn't support v10 yet.

## Architecture

- `src/App.jsx` defines all routes, nested under `components/Layout.jsx` (sticky header, mobile menu,
  theme toggle, footer). `/downloadresume` is a legacy path that redirects to `/contact`.
- Content is data-driven. Edit `src/data/` rather than pages: `profile.js` (name, intro, socials; no résumé PDF, it's on request),
  `projects.js` (the `featured: true` entry renders as the large card on Home and Projects), `resume/*.js`,
  and `about.md`, which is imported with Vite's `?raw` and rendered by `react-markdown`.
- Styling is one file, `src/styles.css`, in a Swiss editorial style: warm paper canvas with a faint grid, huge
  uppercase Inter Tight headlines (`--display`), small letter-spaced Geist Mono captions (`.mono-caps`), hairline
  borders, square frames and outlined pill buttons (`.pill-btn`, `.pill-btn--solid`). Page content sits in `.frame`
  (wide, `--pad` side padding). The home hero in `pages/Home.jsx` is two columns: role, tags and a wide photo frame
  on the left; status, tagline and the big name on the right. Section labels follow the `NN/ Label` pattern.
  `Layout.jsx` renders a fixed corner bar with the theme switch and a live clock. Apple-inspired touches sit on top:
  a frosted header, system (SF) body font, rounded media with `--shadow-media`, a segmented control for the tour
  tabs, an iOS-style theme switch, blue text links (`--link`), screenshots that grow in via CSS scroll-driven
  animations, and `components/ScrollText.jsx`, a statement whose words light up as it scrolls by. Light is the default theme
  (tokens on `:root`); `html[data-theme="dark"]` overrides them, the switch saves the choice to `localStorage`, and an
  inline script in `index.html` applies it before first paint. Use `rgba(var(--ink), a)` for tints so they work in
  both themes. Fonts are Inter, Inter Tight and Geist Mono from Google Fonts.
  Elements with class `reveal` start hidden and fade in when `useReveal` in `Layout.jsx` sees them scroll into
  view, so new sections need that class to animate.
- DeltaDesk's `highlights` in `projects.js` are `{ icon, title, text }` objects rendered as the feature grid in
  `FeaturedProject`; `icon` names come from `components/Icon.jsx`.
- DeltaDesk's `learning` field in `projects.js` drives `components/LearningHub.jsx`, the course grid under the
  featured card. Course links are `https://deltadesks.com/blog/course/<slug>`; the catalog comes from
  `backend/data/blog/courses.json` in the tradelog repo.
- Each page renders exactly one element with `data-testid="heading"`. `src/test/App.test.jsx` asserts on it per
  route, so update that table when you change headings or add routes.
- Deploy: `.github/workflows/github-pages.yml` runs lint, test and build, then on pushes to `main` publishes `dist/`
  to the `gh-pages` branch. `public/CNAME` sets the custom domain.
- The site also builds on Netlify. `netlify.toml` sets the publish folder to `dist` and Node 22, and
  `public/_redirects` sends every path to `index.html` so deep links work.
- DeltaDesk's `screens` field drives `components/ProductTour.jsx`, the tabbed screenshot tour between the featured
  card and the course grid. Its images live in `public/images/projects/deltadesk/`.
- Delta Budget (`building: true` in `projects.js`) renders above DeltaDesk on Home and Projects with its own
  `ProductTour` (pass `name` so each tour gets its own labels). Its screenshots live in
  `public/images/projects/delta-budget/`, come from the Moneta repo and show a fake "Test User" household only.
- The DeltaDesk card image and tour screenshots come from the separate tradelog repo (`frontend/public/docs-images/`). Those
  screenshots use demo data only.
