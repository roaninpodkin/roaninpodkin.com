/**
 * The site's content map, built from the collections. One source for the
 * topic wheel, the SEO tree, the money tree, the site index and llms.txt,
 * so the pictures and the lists can never disagree.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export interface Branch {
  topic: CollectionEntry<'topics'>;
  articles: CollectionEntry<'articles'>[];
  stories: CollectionEntry<'stories'>[];
  /** Everything tagged with the topic, which is what its topic page lists. */
  tagged: number;
}

export async function getBranches(): Promise<Branch[]> {
  const topics = (await getCollection('topics')).sort((a, b) => a.data.order - b.data.order);
  const articles = (await getCollection('articles', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
  const stories = (await getCollection('stories', ({ data }) => !data.draft)).sort(
    (a, b) => a.data.order - b.data.order,
  );
  return topics.map((topic) => ({
    topic,
    // An article is a leaf on its primary topic only, so every leaf has one branch.
    articles: articles.filter((a) => a.data.topics[0].id === topic.id),
    stories: stories.filter((s) => s.data.topics[0]?.id === topic.id),
    tagged:
      articles.filter((a) => a.data.topics.some((t) => t.id === topic.id)).length +
      stories.filter((s) => s.data.topics.some((t) => t.id === topic.id)).length,
  }));
}

/** Proof that lives on other sites: the roots. */
export const ROOTS = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/roanin-podkin-025139285' },
  { label: 'Dennis Yu on Roanin Podkin', url: 'https://dennisyu.com/roaninpodkin/' },
  {
    label: 'Bierstadt in the morning. Denver airport at 7:20.',
    url: 'https://dennisyu.com/jason-amato-roanin-trust/',
  },
  {
    label: 'Clover Mastermind speaker listing',
    url: 'https://growwithclover.com/mastermind-fall-2026/',
  },
] as const;

/** The page where a visitor takes the next step. */
export const MONEY_PAGE = { label: 'For home-service owners', path: '/for-owners/' } as const;
