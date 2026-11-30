import type { APIRoute } from 'astro';

/**
 * Everything is open. The goal of this site is to be found and quoted, by search
 * engines and by AI assistants alike, so AI search and user-triggered fetchers
 * are named and allowed explicitly. Training crawlers are allowed too: a personal
 * brand gains from being known. To opt out of training only, change the last
 * group to "Disallow: /" and leave the others as they are.
 */
const groups: { comment: string; agents: string[] }[] = [
  {
    comment: 'AI search crawlers: these decide whether assistants can cite this site',
    agents: ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'Applebot'],
  },
  {
    comment: 'User-triggered fetchers: a person asked an assistant to read a page',
    agents: ['ChatGPT-User', 'Claude-User', 'Perplexity-User'],
  },
  {
    comment: 'Training crawlers: allowed on purpose (see the note in robots.txt.ts)',
    agents: ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot'],
  },
];

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('sitemap-index.xml', site);
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    ...groups.flatMap((g) => [
      `# ${g.comment}`,
      ...g.agents.map((a) => `User-agent: ${a}`),
      'Allow: /',
      '',
    ]),
    `Sitemap: ${sitemap.href}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
