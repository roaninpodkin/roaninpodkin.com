# Working on roaninpodkin.com

Rules for anyone changing this site: Roanin, a collaborator, or an AI agent. `CLAUDE.md` is a link to this file, so every agent reads the same rules.

## The one rule

Nothing about Roanin, or about anyone else, goes on this site unless it is true and backed by a source. The sources are, in order: `docs/facts.md`, the existing pages in `src/content/`, a recording, or Roanin saying so in writing. If you cannot point to one of those, do not write it. No adjective without a receipt.

## How a change ships

1. Work on a branch. Never push to `main`.
2. Open a pull request. Roanin reviews and merges every one. Nobody merges their own.
3. CI must pass: `npm run lint`, `npm run format:check`, `npm run check`, `npm run build`, `npm run check:site`.
4. Keep a pull request small: at most three new pages. One story per article.
5. After a merge is deployed, open the public URL and read the thing you changed.
6. Leave a job note in `notes/` (see below) in the same pull request.
7. Say who did the work. A commit made by an AI agent names the agent in a `Co-Authored-By` or `Assisted-by` line, and is never presented as written by Roanin alone.

Outside contributors work from a fork. Only touch `src/content/` and `notes/` unless the pull request says why it needs more.

## Development

```sh
npm ci
npm run dev        # http://localhost:4321
```

When starting the dev server from an agent, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

Run every check before you open a pull request:

```sh
npm run lint && npm run format:check && npm run check && npm run build && npm run check:site
```

`check:site` reads the built pages and fails on a missing title, description or h1, on structured data that does not parse, and on any broken internal link.

`npm run format` fixes formatting.

## Where things live

| What                  | Where                                    | URL                              |
| --------------------- | ---------------------------------------- | -------------------------------- |
| Articles              | `src/content/articles/<slug>/index.md`   | `/<slug>/` (site root)           |
| Story chapters        | `src/content/stories/<slug>/index.md`    | `/stories/<slug>/`               |
| Topic hubs            | `src/content/topics/<slug>.md`           | `/topics/<slug>/`                |
| People                | `src/content/people/<slug>/index.md`     | `/people/<slug>/`                |
| Photo albums          | `src/content/logbook/<album>/album.json` | `/logbook/<album>/`              |
| Other page copy       | `src/content/copy.json`                  |                                  |
| Name, bio, profiles   | `src/consts.ts`                          | feeds schema, footer, `llms.txt` |
| Facts about Roanin    | `docs/facts.md`                          |                                  |
| How to add each thing | `docs/adding-content.md`                 |                                  |
| Voice                 | `docs/voice.md`                          |                                  |
| The plan              | `docs/blueprint.md`                      |                                  |

Every collection has a schema in `src/content.config.ts`. A missing or wrong field fails the build. That is on purpose.

## Rules that do not bend

- **URLs are permanent.** Never rename a published folder in `src/content/`. Never change `/about/`. If a URL truly has to move, say so in the pull request and add a redirect.
- **One bio.** The short bio lives in `SITE.bio` in `src/consts.ts`. Use those words. Do not write a second version.
- **One job title.** `SITE.jobTitle`. Copy and schema must match it.
- **Real photos only.** No stock, no AI images. Every image needs alt text that says who, where and when.
- **People.** Add a person only with a first-hand connection and a photo of Roanin with them. Never invent a title, a company or a quote. Before naming someone, check a second identifier (their site, their company) so you have the right person.
- **Quotes.** Only from a recording or a written message, with where and when it was said.
- **Dates.** `date` is the real publish date. No backdating. Set `updated` when you change an article.
- **Recordings.** An article built from a recording embeds it at the top through the `media` field. Use real IDs only.
- **Links.** Link people to their own site on first mention. Link text is three to six plain words, never "click here". Use root-relative links for this site: `/about/`.
- **Every article has a home.** The first entry in `topics` is its branch. An article with no topic does not ship.
- **Plain labels.** Navigation uses plain words. The ocean names (islands, logbook, the floor) are subtitles and decoration, never the only label.
- **Schema.** One `Person` node with the id `https://roaninpodkin.com/#person`, built in `src/lib/schema.ts`. Pages reference it. Do not declare a second one. `sameAs` lists only profiles Roanin controls (`PROFILES` in `src/consts.ts`).
- **No secrets** in the repository, in commit messages, or in job notes.
- **Markers.** If your tooling adds batch markers, put them in the `markers` frontmatter field. They are written into the page's HTML as a `data-markers` attribute, so an anonymous fetch finds them, and they never show as text.

## Job notes

One file per job in `notes/`, named `YYYY-MM-DD-<who-or-model>-<slug>.md`. Keep it short:

- What was asked
- What changed (files and URLs)
- What was checked, and how
- What is left, and the next step

Read the three newest notes before you start.

## Astro documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
