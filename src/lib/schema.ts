/**
 * schema.org helpers. One Person node with one stable @id is referenced from
 * every page, so search engines and AI assistants see a single entity.
 */
import { PROFILES, SITE } from '../consts';

export const PERSON_ID = `${SITE.url}/#person`;
export const WEBSITE_ID = `${SITE.url}/#website`;
export const ABOUT_URL = `${SITE.url}/about/`;

/** Topics Roanin writes about. Kept in sync with src/content/topics. */
const KNOWS_ABOUT = [
  'Sales development',
  'Home-service businesses',
  'Applied AI for small business',
  'AI agents and workflow automation',
  'Personal branding',
];

type Node = Record<string, unknown>;

export function personNode(): Node {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE.name,
    givenName: 'Roanin',
    familyName: 'Podkin',
    description: SITE.bio,
    url: SITE.url,
    mainEntityOfPage: ABOUT_URL,
    image: {
      '@type': 'ImageObject',
      url: new URL(SITE.headshot, SITE.url).href,
      width: 800,
      height: 800,
      caption: SITE.name,
    },
    jobTitle: SITE.jobTitle,
    worksFor: { '@type': 'Organization', name: SITE.employer, url: SITE.avoca },
    alumniOf: { '@type': 'CollegeOrUniversity', name: SITE.school, url: SITE.schoolUrl },
    homeLocation: { '@type': 'Place', name: SITE.location },
    knowsAbout: KNOWS_ABOUT,
    sameAs: PROFILES.map((p) => p.url),
  };
}

export function websiteNode(): Node {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    publisher: { '@id': PERSON_ID },
    inLanguage: SITE.lang,
  };
}

/** Breadcrumb trail. Pass [label, path] pairs after Home; paths are site-relative. */
export function crumbsNode(trail: [name: string, path: string][]): Node {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'] as [string, string], ...trail].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: new URL(path, SITE.url).href,
    })),
  };
}

/** A short reference to the author that also works when @id is not followed. */
export const authorRef = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: SITE.name,
  url: ABOUT_URL,
};

export interface ArticleInput {
  url: string;
  headline: string;
  description: string;
  published: Date;
  modified?: Date;
  image?: string;
  about?: Node[];
  mentions?: Node[];
}

export function articleNode(a: ArticleInput): Node {
  return {
    '@type': 'Article',
    '@id': `${a.url}#article`,
    headline: a.headline,
    description: a.description,
    datePublished: a.published.toISOString(),
    dateModified: (a.modified ?? a.published).toISOString(),
    author: authorRef,
    publisher: { '@id': PERSON_ID },
    mainEntityOfPage: a.url,
    isPartOf: { '@id': WEBSITE_ID },
    inLanguage: SITE.lang,
    ...(a.image ? { image: a.image } : {}),
    ...(a.about?.length ? { about: a.about } : {}),
    ...(a.mentions?.length ? { mentions: a.mentions } : {}),
  };
}

/** Questions and answers shown on the page, mirrored as FAQPage markup. */
export function faqNode(items: { q: string; a: string }[]): Node {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}
