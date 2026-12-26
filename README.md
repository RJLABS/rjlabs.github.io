# Chetree — company website content + Chetree-GW OS manual

Unified Astro site deployed at **https://rjlabs.github.io/**:

- **Chetree company pages** — all content from [chetree.com](https://chetree.com) / the
  `RJLABS/chetree-website` repo (copy tables, products, solutions, projects, blog posts,
  images), rendered with the **current Chetree web UI** (the ThingsBoard-docs-inspired
  Starlight theme — no Tailwind or original website components).
- **Chetree-GW OS manual** — end-user manual built with Starlight, with device screenshots
  and setup instructions.

Both parts share one design language, header/footer style, brand tokens, and light/dark theme.
Default locale is **Bahasa Indonesia** at `/`; **English** lives under `/en/`.

## Quick start

```bash
npm install        # first time only
npm run dev        # local dev server at http://localhost:4321
npm run build      # production build into ./dist
npm run preview    # preview the production build locally
npm run check      # Astro + TypeScript diagnostics
```

Requires Node.js 24 (see `.nvmrc`).

## Routes

| Page | Indonesian (default) | English |
| --- | --- | --- |
| Home | `/` | `/en/` |
| Products list | `/produk/` | `/en/produk/` |
| Product detail | `/produk/<slug>/` | `/en/produk/<slug>/` |
| Solutions list | `/solusi/` | `/en/solusi/` |
| Solution detail | `/solusi/<slug>/` | `/en/solusi/<slug>/` |
| Services | `/layanan/` | `/en/layanan/` |
| Projects list | `/proyek/` | `/en/proyek/` |
| Project detail | `/proyek/<slug>/` | `/en/proyek/<slug>/` |
| Blog list / post | `/blog/`, `/blog/<slug>/` | `/en/blog/`, `/en/blog/<slug>/` |
| About | `/tentang/` | `/en/tentang/` |
| Contact | `/kontak/` | `/en/kontak/` |
| Service area | `/area-layanan/` | `/en/area-layanan/` |
| **Chetree-GW OS manual** | `/manual/` | `/en/manual/` |

Legacy docs URLs redirect: `/id` → `/`, `/id/manual` → `/manual/`.

## Project layout

```text
.
├── astro.config.mjs               # Starlight (docs) + MDX + locales + redirects + site URL
├── public/
│   ├── favicon.svg, brand.svg     # brand assets
│   ├── social-chetree.png         # OG image from chetree-website
│   ├── images/manual/             # device WebUI screenshots for the manual
│   └── robots.txt
├── src/
│   ├── copy/{id,en}.ts            # all marketing copy (content ported from chetree-website)
│   ├── content/
│   │   ├── products/              # product JSON (id + en)
│   │   ├── solutions/             # solution JSON (id + en)
│   │   ├── projects/              # project JSON
│   │   ├── blog/{id,en}/          # MDX articles
│   │   └── docs/
│   │       ├── manual.md          # Chetree-GW OS manual — Bahasa Indonesia (/manual/)
│   │       └── en/manual.md       # Chetree-GW OS manual — English (/en/manual/)
│   ├── components/
│   │   ├── Header.astro, Sidebar.astro   # Starlight docs header/sidebar overrides
│   │   └── marketing/             # Header, Footer, Icon, CtaBand, page section components
│   ├── layouts/
│   │   ├── MarketingLayout.astro  # marketing HTML shell (meta, theme, header/footer)
│   │   └── (Starlight docs use Starlight's own layout + overrides)
│   ├── pages/                     # marketing routes (id at root, en under /en/), rss.xml
│   ├── lib/site.ts, whatsapp.ts   # business facts + WhatsApp helpers
│   ├── utils/locale.ts, metadata.ts  # locale routing + SEO metadata/JSON-LD
│   ├── styles/custom.css          # shared theme tokens + Starlight docs styling
│   └── styles/marketing.css       # marketing page components styling
└── .github/workflows/deploy.yml   # build + publish dist to gh-pages
```

## Editing content

- **Marketing copy** — edit `src/copy/id.ts` (Indonesian) or `src/copy/en.ts` (English). Both
  must satisfy the same `Copy` shape; a missing translation is a type error.
- **Products / solutions / projects / blog** — JSON and MDX files under `src/content/`.
  Product and solution filenames end with `-id` / `-en`; blog posts live in `blog/id/` and
  `blog/en/`.
- **Marketing page templates** — `src/components/marketing/*Page.astro` and
  `*Detail.astro`, wrapped by thin route files in `src/pages/` and `src/pages/en/`.
- **Manual docs** — edit `src/content/docs/manual.md` (Indonesian, default) and
  `src/content/docs/en/manual.md` (English). Screenshots live in `public/images/manual/`
  (captured from the lab gateway at `192.168.196.165`, width ~1680 px).
- **Contact form** — static GitHub Pages has no serverless backend, so the form validates
  fields and opens WhatsApp with the message pre-filled (`src/components/marketing/ContactPage.astro`).
- **Design** — brand tokens and docs styling in `src/styles/custom.css`; marketing page
  layout/cards/buttons in `src/styles/marketing.css`. Marketing header/footer are
  `src/components/marketing/MarketingHeader.astro` and `MarketingFooter.astro`.
- **SEO metadata** — `src/utils/metadata.ts` builds title/description/canonical/hreflang/
  JSON-LD for marketing pages. `SITE.url` in `src/lib/site.ts` is `https://chetree.com`
  (used for canonical/OG URLs); update it if the production domain changes.

## Deploying to GitHub Pages

1. Repository: `git@github.com:RJLABS/rjlabs.github.io.git`. Source branches `main` and
   `master` are kept at the same commit; the workflow triggers on both.
2. **Settings → Pages** serves from the **`gh-pages`** branch (root).
3. Push to `main` / `master` or run **Deploy to GitHub Pages** manually. The workflow runs
   `npm ci`, `npm run build`, and force-pushes `dist/` (includes `.nojekyll`) to `gh-pages`.
4. Live at https://rjlabs.github.io/ after the Pages rebuild completes.

> **History:** the old 2021 devfolio portfolio was preserved on remote branch
> `backup/portfolio-src-2021` before this site replaced it.
