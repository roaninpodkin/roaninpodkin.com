# roaninpodkin.com

Personal site built with [Astro](https://astro.build), TypeScript (strict), and Tailwind CSS v4. Hosted on GitHub Pages; DNS via Cloudflare.

## Develop

Open in **GitHub Codespaces** (Code → Codespaces → Create) — the dev container installs everything. Or locally with Node 22:

```sh
npm ci
npm run dev        # http://localhost:4321
```

| Command           | What it does                     |
| ----------------- | -------------------------------- |
| `npm run dev`     | Local dev server                 |
| `npm run build`   | Production build to `dist/`      |
| `npm run preview` | Serve the production build       |
| `npm run lint`    | ESLint (TS + Astro)              |
| `npm run format`  | Prettier (with Tailwind sorting) |
| `npm run check`   | Astro/TypeScript type check      |

## Deploy

Every push to `main` runs lint, type-check, and build, then deploys to GitHub Pages (`.github/workflows/deploy.yml`). Pull requests run the same checks without deploying.

## Under construction mode

While the site is being built, the public domain serves the static page in `construction/` instead of the Astro build. This is controlled by the repo variable `SITE_MODE`:

```sh
gh variable set SITE_MODE --body live          # publish the real site
gh variable set SITE_MODE --body construction  # back to the "being built" page
```

Then re-run the deploy (`gh workflow run deploy.yml`) or push to `main`.

In construction mode the real site is still built and published at an **unlisted path**, `https://roaninpodkin.com/<PREVIEW_PATH>/` (repo variable `PREVIEW_PATH`), so it can be checked on any device. Preview builds are `noindex` and have no sitemap. Internal links go through `href()` in `src/lib/url.ts` so they work under either base path.

## Adding photos from a phone

Photos live in the **Logbook** (`src/content/logbook/<album>/album.json` + images). To add some from the GitHub app:

1. Open the repo in the GitHub app → **Issues** → **New issue** → choose **Add photos**.
2. Change the title to the album name, e.g. `Photos: Thailand 2025`.
3. Attach photos in the body. A line of text directly under a photo becomes its caption. Optionally fill in Place / Date / Caption.
4. Submit. `.github/workflows/photos.yml` runs `scripts/photos-from-issue.mjs`, which downloads, resizes (max 2000 px, JPEG) and commits the images, comments on the issue, closes it, and redeploys.

A second issue with the same title adds to the same album. Only issues opened by the repository owner are processed.

## Old site

`old-site/` holds the archived WordPress site (content, HTML, images) and the DNS records needed to point the domain back at it. See `old-site/README.md`. Its ten articles are live again at their original addresses, from `src/content/articles/`.

## Structure

The site follows a plain, proof-first structure. The ocean look is the identity on top of it. `docs/blueprint.md` explains why.

- `src/pages/index.astro` – the home page, top to bottom: who I am with four linked numbers, my story (the sea chart), what I do, the featured recording and latest writing, what people say, people, photos, say hello. Sections are listed in `src/consts.ts` (`DIVE`); `DiverGauge.astro` is the section rail.
- `src/content/articles/<slug>/index.md` – one folder per article, served at `/<slug>/` at the site root. The folder name is the URL. Never rename one.
- `src/content/topics/<slug>.md` – the topic hubs at `/topics/<slug>/`. Every article and story hangs on one.
- `src/content/people/<slug>/index.md` – people pages at `/people/<slug>/`. Real connections only, with a photo of the two of us.
- `src/content/stories/<slug>/index.md` – chapters of my story at `/stories/<slug>/`. `order` places it on the chain; `quest: true` makes it the Side Quests island; `chart` positions the island.
- `src/content/logbook/<album>/album.json` – photo albums by place at `/logbook/<album>/`. `coords: [lat, lng]` puts a pin on the world map.
- `src/content/copy.json` – all other page copy.
- `src/pages/proof.astro`, `for-owners.astro`, `topic-wheel.astro`, `seo-tree.astro`, `money-tree.astro`, `accessibility.astro` – proof and mentions, the page for home-service owners, and the three maps of the site.
- `src/lib/tree.ts` – the content map behind the topic wheel, the trees and `llms.txt`.

## Contributing

Read `AGENTS.md` first. It applies to people and AI agents alike. Facts about me are in `docs/facts.md`, the voice is in `docs/voice.md`, and `docs/adding-content.md` shows how to add an article, a person or a topic. Every change is a pull request that I review.

## SEO

- Site metadata, the one-sentence bio and my profiles live in `src/consts.ts`; per-page title/description via `BaseLayout` props.
- One schema.org `Person` with a stable id, built in `src/lib/schema.ts` and referenced from every page. `/about/` is a `ProfilePage`; articles are `Article` with author, topic and the people mentioned; every inner page has a `BreadcrumbList`.
- Canonical URLs and Open Graph/Twitter cards in `src/components/SEO.astro`.
- `sitemap-index.xml` (via `@astrojs/sitemap`, with real `lastmod` dates for articles), `robots.txt` (open to search and AI crawlers), `rss.xml` and `llms.txt` generated at build.
- Recordings load only on click. Fonts are self-hosted, HTML is compressed, and links prefetch on hover.
