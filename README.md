# Chetree — landing page & documentation

Minimal company landing page (based on [chetree.com](https://chetree.com)) and developer
documentation for **Chetree** — IoT & telemetry solutions (AWLR, data logger, gateway, dan
dashboard IoT) and the Chetree OS ESP32 gateway firmware.

Built with [Astro](https://astro.build/) + [Starlight](https://starlight.astro.build/) and
deployed to GitHub Pages at **https://rjlabs.github.io/**.

## Quick start

```bash
npm install        # first time only
npm run dev        # local dev server at http://localhost:4321
npm run build      # production build into ./dist
npm run preview    # preview the production build locally
npm run check      # Astro + TypeScript diagnostics
```

Requires Node.js 24 (see `.nvmrc`).

## Project layout

```text
.
├── astro.config.mjs            # Starlight config: title, sidebar, locales, site URL
├── public/
│   ├── favicon.svg             # browser tab icon
│   ├── robots.txt              # crawler rules + sitemap URL
│   └── images/manual/          # device WebUI screenshots used in the manual
├── src/
│   ├── assets/
│   │   ├── logo.svg            # nav/sidebar brand mark (Chetree tree + nodes)
│   │   └── hero-monitoring.svg # landing hero: Chetree Water Monitoring preview
│   ├── components/
│   │   ├── Icon.astro          # inline SVG icon set
│   │   └── Landing.astro       # landing page sections (solutions, pillars, CTA, …)
│   ├── content/docs/
│   │   ├── index.mdx           # splash landing page (hero + <Landing />)
│   │   ├── manual.md           # Chetree-GW OS end-user manual, English (/manual/)
│   │   └── id/                 # Bahasa Indonesia locale (/id/, /id/manual/)
│   └── styles/custom.css       # Chetree theme: fonts, accent colors, landing tokens
└── .github/workflows/deploy.yml  # build + deploy to GitHub Pages on push to main
```

## Editing content

- **Landing page** is a minimal Indonesian company page based on [chetree.com](https://chetree.com):
  hero copy lives in `src/content/docs/index.mdx`, and the solutions grid, pillars, contact CTA,
  and footer live in `src/components/Landing.astro`. External links point to chetree.com pages;
  the "Baca Dokumentasi" link points to the internal docs. Hero art is
  `src/assets/hero-monitoring.svg` (a Water Monitoring dashboard preview).
- **Docs pages** are Markdown in `src/content/docs/`. The sidebar is defined explicitly in
  `astro.config.mjs` under `starlight({ sidebar })`; add an entry there when you add a page,
  or change an entry to use `autogenerate` if you prefer file-based ordering.
- **Theme**: edit `src/styles/custom.css`. Brand colors are the `--sl-color-accent-*` and
  `--ch-*` variables. Logo and hero art are plain SVGs in `src/assets/`.
- **Docs layout** is styled after [thingsboard.io/docs](https://thingsboard.io/docs/):
  `src/components/Header.astro` adds the top navigation + search + language/theme selectors +
  "Konsultasi Gratis" CTA; `src/components/Sidebar.astro` adds the docs/language switcher card;
  `custom.css` provides the gradient/grid backgrounds, pastel cards, tinted callouts, table
  styling, and the card-style table of contents. Component overrides are registered under
  `starlight({ components })` in `astro.config.mjs`.
- **Site URL / project pages**: `site: 'https://rjlabs.github.io'` is set in
  `astro.config.mjs`. This repo must be named **`rjlabs.github.io`** to be served at the
  domain root. If you move to a project repo (e.g. `chetree-docs`), set `site` to
  `https://rjlabs.github.io/chetree-docs` and add `base: '/chetree-docs'`; internal
  absolute links in docs (`/manual/...`) would then need the base prefix or relative paths.

## Deploying to GitHub Pages

1. The repository is `git@github.com:RJLABS/rjlabs.github.io.git` (source branch `main`;
   the repo's default branch `master` is kept at the same commit, and the workflow triggers on
   both).
2. **Settings → Pages → Build and deployment** serves from the **`gh-pages`** branch,
   root folder. This is the existing configuration for https://rjlabs.github.io/.
3. Push to `main` (or run the **Deploy to GitHub Pages** workflow manually). The workflow
   installs dependencies, builds `dist/`, and force-pushes an orphan commit with the built
   site (including `.nojekyll` from `public/`) to `gh-pages` via
   `peaceiris/actions-gh-pages`.
4. The site appears at https://rjlabs.github.io/ (allow a minute for Pages to rebuild).

> **History:** the old 2021 devfolio portfolio was preserved on the remote branches
> `backup/portfolio-src-2021` (old `master`) and `backup/portfolio-gh-pages-2021` (old
> `gh-pages`) before this site replaced it.

## Docs

The documentation is intentionally minimal and end-user focused. For now it has one entry:

- **`/manual/` — Chetree-GW OS Manual** (English): setup steps and a screenshot-guided tour of
  every menu (Dashboard, Devices, Sync, Console, Info, CSV Storage, Config, Upgrade, Tools,
  Restart) plus high-level troubleshooting.
- **`/id/manual/` — Manual Chetree-GW OS** (Bahasa Indonesia): the same manual translated.
  Starlight's language selector (enabled via `defaultLocale`/`locales` in `astro.config.mjs`)
  switches between `/` (English locale) and `/id/` (Indonesian locale).

Screenshots live in `public/images/manual/` and were captured from the lab gateway at
`192.168.196.165`. To refresh them after a UI change, open each menu on the gateway (width
~1680 px) and replace the matching PNG. Additional manual pages can be added under
`src/content/docs/manual/` and listed in the `sidebar` in `astro.config.mjs`.
