# 2026-11-30 · Claude · blueprint prototype

## What was asked

Research Dennis Yu's personal brand site template and current SEO and AI search practice, write a blueprint, and build a first pass of the new structure on a separate branch. Nothing goes live.

## What changed

Branch `blueprint-prototype`. `main` is untouched.

- Restored the ten original articles as real pages at their original root URLs (`src/content/articles/`). Removed their redirects from `astro.config.mjs`.
- New collections with schemas: `articles`, `topics`, `people`. Stories gained a `topics` field.
- New pages: `/blog/`, `/topics/` and four topic hubs, `/people/` with Dennis Yu and Jason Amato, `/proof/`, `/for-owners/`, `/topic-wheel/`, `/seo-tree/`, `/money-tree/`, `/accessibility/`, `/rss.xml`, `/llms.txt`.
- Home page rebuilt in the template's order, keeping the ocean look and the sea chart.
- The slide-in story reader now fetches each story from its own page, so story text lives at one URL only. No hidden copies remain on the home page or on `/stories/`.
- About page is now the entity home: the short bio, a dated timeline with a source link on every line, profiles, quick answers.
- Plain navigation labels. The ocean names are subtitles.
- Schema: one `Person` in `src/lib/schema.ts`, `ProfilePage` on `/about/`, `Article` with author, topics and people, breadcrumbs everywhere. The email address is no longer in the markup.
- Sitemap `lastmod` is the real article date, not the build time. `robots.txt` names the AI search crawlers. PNG favicons added.
- Docs: `AGENTS.md`, `docs/facts.md`, `docs/voice.md`, `docs/adding-content.md`, `docs/blueprint.md`.

## What was checked

- `npm run lint`, `npm run format:check`, `npm run check`, `npm run build` and `npm run check:site` pass. 51 pages build.
- A browser test opened the story reader, moved to the next story, closed it, followed an island link from the home page, and pressed play on a recording. No page errors.
- Looked at the built home page at desktop and phone width, and at an article, About, a topic hub, a person page, proof, the topic wheel and both trees.
- A second reviewer read the whole branch. Its confirmed findings were fixed: the story reader no longer rewrites the address after it is closed mid-load, the topic wheel and the trees pass contrast and read at phone width, their links have names for screen readers, the feed uses `dc:creator`, and `check:site` now catches an internal link that is missing the preview prefix.
- The first hike video's poster is now a local copy (`public/video/bierstadt-invite-poster.jpg`) of the frame the old site loaded from dennisyu.com, so no page contacts another site before play. The video file itself still streams from dennisyu.com.
- Not checked: Lighthouse scores, real devices, the live Search Console.

## What is left

See "What is left" in `docs/blueprint.md`. The short list:

1. Roanin reviews every new sentence. The list of copy to confirm is in `docs/blueprint.md`.
2. Confirm the photo choices on the home page and the people pages.
3. Decide the public job title and use it everywhere.
4. Merge to `main` only when ready. The deploy workflow publishes `main`.
