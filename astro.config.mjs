// @ts-check
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Construction-mode deploys publish the real build under an unlisted sub-path
// (see .github/workflows/deploy.yml). Preview builds are noindexed and skip the sitemap.
const isPreview = process.env.PUBLIC_SITE_PREVIEW === '1';
const base = process.env.SITE_BASE || '/';
const site = 'https://roaninpodkin.com';

/**
 * Real last-modified dates for the sitemap. Google only trusts lastmod when it
 * is accurate, so articles report their own `updated` or `date`, and every
 * other URL leaves lastmod out instead of claiming the build time.
 */
function articleDates() {
  /** @type {Map<string, string>} */
  const dates = new Map();
  const dir = new URL('./src/content/articles/', import.meta.url);
  for (const slug of readdirSync(dir)) {
    try {
      const text = readFileSync(new URL(`${slug}/index.md`, dir), 'utf8');
      const front = text.split('---')[1] ?? '';
      const stamp = /^updated:\s*(.+)$/m.exec(front)?.[1] ?? /^date:\s*(.+)$/m.exec(front)?.[1];
      if (stamp) dates.set(`${site}/${slug}/`, new Date(stamp.trim()).toISOString());
    } catch {
      // Not an article folder.
    }
  }
  return dates;
}
const lastmod = articleDates();

// https://astro.build/config
export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  compressHTML: true,
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  build: {
    // Inline small stylesheets to avoid render-blocking requests.
    inlineStylesheets: 'auto',
    format: 'directory',
  },
  image: {
    responsiveStyles: true,
    layout: 'constrained',
  },
  // Leftover WordPress system URLs. The ten articles are real pages again at their
  // original addresses (src/content/articles), and /proof/ is a real page.
  redirects: {
    '/author/roanin/': '/about/',
    '/category/uncategorized/': '/blog/',
    '/demos/': '/blog/',
    '/feed/': '/rss.xml',
  },
  integrations: isPreview
    ? []
    : [
        sitemap({
          serialize: (item) => {
            const stamp = lastmod.get(item.url);
            return stamp ? { ...item, lastmod: stamp } : item;
          },
        }),
      ],
  vite: {
    plugins: [tailwindcss()],
  },
});
