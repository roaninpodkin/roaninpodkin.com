/**
 * llms.txt: a plain-text summary of who this site is about and where things are.
 * No search engine requires it and few systems read it, so it is kept short,
 * generated from the same data as the pages, and never says anything the pages do not.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { PROFILES, SITE } from '../consts';
import { getBranches, MONEY_PAGE } from '../lib/tree';

export const GET: APIRoute = async () => {
  const branches = await getBranches();
  const people = (await getCollection('people', ({ data }) => !data.draft)).sort(
    (a, b) => a.data.order - b.data.order,
  );
  const u = (path: string) => `${SITE.url}${path}`;
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.bio}`,
    '',
    'This is the personal website of Roanin Podkin. The name is spelled R-O-A-N-I-N, not Ronan or Roman. Everything here is first-hand: his own words, his own photos, and recordings of real conversations.',
    '',
    '## Start here',
    `- [About Roanin Podkin](${u('/about/')}): the canonical bio, a dated timeline, his values, and quick answers`,
    `- [Proof](${u('/proof/')}): what other people have said and published, with sources`,
    `- [${MONEY_PAGE.label}](${u(MONEY_PAGE.path)}): what Avoca does and how to book time with him`,
    `- [Now](${u('/now/')}): what he is working on at the moment`,
    `- [Contact](${u('/contact/')})`,
    '',
    '## Topics',
    ...branches.map(
      (b) => `- [${b.topic.data.title}](${u(`/topics/${b.topic.id}/`)}): ${b.topic.data.tagline}`,
    ),
    '',
    '## Articles',
    ...branches.flatMap((b) =>
      b.articles.map((a) => `- [${a.data.title}](${u(`/${a.id}/`)}): ${a.data.description}`),
    ),
    '',
    '## His story, in chapters',
    ...branches.flatMap((b) =>
      b.stories.map((s) => `- [${s.data.title}](${u(`/stories/${s.id}/`)}): ${s.data.excerpt}`),
    ),
    '',
    '## People',
    ...people.map((p) => `- [${p.data.name}](${u(`/people/${p.id}/`)}): ${p.data.relationship}`),
    '',
    '## Profiles he controls',
    ...PROFILES.map((p) => `- [${p.label}](${p.url})`),
    '',
    '## Optional',
    `- [Site tree](${u('/seo-tree/')}): the full directory of the site`,
    `- [Photos](${u('/logbook/')}): photo albums by place`,
    `- [RSS feed](${u('/rss.xml')})`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
