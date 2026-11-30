import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const folderId = ({ entry }: { entry: string }) => entry.split('/')[0];

const stories = defineCollection({
  // One folder per story: src/content/stories/<slug>/index.md
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/stories',
    generateId: folderId,
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      place: z.string(),
      dateLabel: z.string(),
      date: z.coerce.date(),
      excerpt: z.string(),
      /** Show the excerpt under the title in the reader and on the story page. */
      showExcerpt: z.boolean().default(true),
      /** Position in the chain. Side quests sit outside the chain. */
      order: z.number(),
      quest: z.boolean().default(false),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
      /** Topic hubs this chapter belongs to (see src/content/topics). */
      topics: z.array(reference('topics')).default([]),
      /** Where the island sits on the sea chart (1000 × 620 viewBox). */
      chart: z.object({
        x: z.number(),
        y: z.number(),
        r: z.number(),
        seed: z.number(),
        kind: z.enum(['island', 'quests']).default('island'),
        labelAt: z.enum(['r', 'l', 't', 'b']).default('r'),
      }),
    }),
});

/** A recording shown at the top of an article. Loaded on click, never on page load. */
const media = z.discriminatedUnion('kind', [
  z.object({
    kind: z.literal('descript'),
    /** The id in share.descript.com/view/<id> */
    id: z.string(),
    title: z.string(),
    duration: z.string().optional(),
    caption: z.string().optional(),
  }),
  z.object({
    kind: z.literal('youtube'),
    id: z.string(),
    title: z.string(),
    duration: z.string().optional(),
    caption: z.string().optional(),
  }),
  z.object({
    kind: z.literal('video'),
    /** Public path (/video/x.mp4) or absolute URL. */
    src: z.string(),
    poster: z.string().optional(),
    title: z.string(),
    portrait: z.boolean().default(false),
    caption: z.string().optional(),
  }),
]);

const articles = defineCollection({
  // One folder per article: src/content/articles/<slug>/index.md
  // The folder name is the URL: /<slug>/ at the site root. Never rename a published folder.
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/articles',
    generateId: folderId,
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(70),
      /** Meta description and card text. One or two plain sentences. */
      description: z.string().min(50).max(170),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      /** First topic is the primary one (breadcrumb and hub link). */
      topics: z.array(reference('topics')).min(1),
      /** People named in the article who have a page in src/content/people. */
      people: z.array(reference('people')).default([]),
      cover: image(),
      coverAlt: z.string(),
      media: z.array(media).default([]),
      /** Batch markers from the tool that produced the article. Kept, never rendered. */
      markers: z.array(z.string()).default([]),
      /** Restored from the earlier WordPress site at its original address. */
      restored: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

const topics = defineCollection({
  // src/content/topics/<slug>.md  →  /topics/<slug>/
  loader: glob({ pattern: '*.md', base: './src/content/topics' }),
  schema: z.object({
    title: z.string(),
    /** One line under the title and on cards. */
    tagline: z.string(),
    /** Meta description. */
    description: z.string().min(50).max(170),
    order: z.number(),
  }),
});

const people = defineCollection({
  // One folder per person: src/content/people/<slug>/index.md  →  /people/<slug>/
  // Only people with a documented, first-hand connection. Never invent facts about them.
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/people',
    generateId: folderId,
  }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** What they are known for, in a few words. */
      role: z.string(),
      /** One sentence on how we know each other. */
      relationship: z.string(),
      /** Meta description. */
      description: z.string().min(50).max(170),
      /** Their own site. */
      site: z.url(),
      /** Their official profiles, for schema sameAs. */
      sameAs: z.array(z.url()).default([]),
      /** A photo of the two of us. Proof of the connection; no stock headshots. */
      photo: image(),
      photoAlt: z.string(),
      /** Pages they have published about me or with me. */
      theirPages: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      order: z.number().default(99),
      draft: z.boolean().default(false),
    }),
});

const logbook = defineCollection({
  loader: glob({ pattern: '*/album.json', base: './src/content/logbook' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      place: z.string().optional(),
      /** [latitude, longitude] for the world map pin. */
      coords: z.tuple([z.number(), z.number()]).optional(),
      /** Display date, e.g. "Aug 2026". */
      date: z.string().optional(),
      /** Sortable date, YYYY-MM-DD. */
      sortDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      caption: z.string().optional(),
      photos: z.array(
        z.discriminatedUnion('kind', [
          z.object({
            kind: z.literal('image'),
            src: image(),
            alt: z.string().optional(),
            caption: z.string().optional(),
          }),
          z.object({
            kind: z.literal('video'),
            /** Public path, e.g. /logbook/<album>/clip.mp4 */
            src: z.string(),
            poster: image().optional(),
            caption: z.string().optional(),
          }),
        ]),
      ),
    }),
});

export const collections = { stories, articles, topics, people, logbook };
