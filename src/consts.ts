export const SITE = {
  name: 'Roanin Podkin',
  title: 'Roanin Podkin',
  description:
    'Roanin Podkin: sales development at Avoca in Santa Barbara, UCSB economics, from Vacaville. His story, what he is working on now, his writing, and photos from the road.',
  /**
   * The one-sentence bio. Use these exact words wherever a short bio is needed
   * (schema, llms.txt, LinkedIn, guest bios) so every source says the same thing.
   */
  bio: 'Roanin Podkin works in sales development at Avoca in Santa Barbara, California. He studied economics at UC Santa Barbara, taught himself AI, and ran an AI consulting practice before joining Avoca in July 2026.',
  url: 'https://roaninpodkin.com',
  locale: 'en_US',
  lang: 'en',
  ogImage: '/og-default.png',
  headshot: '/roanin.jpg',
  email: 'roaninpodkin@gmail.com',
  linkedin: 'https://www.linkedin.com/in/roanin-podkin-025139285',
  github: 'https://github.com/roaninpodkin',
  booking: 'https://avoca.chilipiper.com/me/roanin-podkin/meeting-with-roanin',
  avoca: 'https://www.avoca.ai/',
  location: 'Santa Barbara, California',
  hometown: 'Vacaville, California',
  jobTitle: 'Sales Development Representative',
  employer: 'Avoca',
  school: 'University of California, Santa Barbara',
  schoolUrl: 'https://www.ucsb.edu/',
} as const;

/**
 * Official profiles of Roanin himself. These feed schema.org sameAs, the footer
 * and llms.txt. Add a profile here only once it exists and links back to this site.
 */
export const PROFILES = [
  { label: 'LinkedIn', url: SITE.linkedin },
  { label: 'GitHub', url: SITE.github },
] as const;

/** Plain labels on purpose: people and search engines should never have to guess. */
export const NAV = [
  { label: 'About', path: '/about/' },
  { label: 'Stories', path: '/stories/' },
  { label: 'Blog', path: '/blog/' },
  { label: 'Topics', path: '/topics/' },
  { label: 'People', path: '/people/' },
  { label: 'Photos', path: '/logbook/' },
] as const;

/** Second-level links for the footer and the site index. */
export const MORE_NAV = [
  { label: 'Now', path: '/now/' },
  { label: 'Proof', path: '/proof/' },
  { label: 'Contact', path: '/contact/' },
  { label: 'Site tree', path: '/seo-tree/' },
] as const;

/**
 * The home page sections, top to bottom. `label` is what people read;
 * `depth` is the dive metaphor, shown small beside it.
 */
export const DIVE = [
  { id: 'surface', label: 'Hello', depth: 'Surface' },
  { id: 'story', label: 'My story', depth: '5 m' },
  { id: 'work', label: 'What I do', depth: '12 m' },
  { id: 'writing', label: 'Writing', depth: '18 m' },
  { id: 'proof', label: 'Proof', depth: '24 m' },
  { id: 'people', label: 'People', depth: '30 m' },
  { id: 'photos', label: 'Photos', depth: '36 m' },
  { id: 'floor', label: 'Say hello', depth: 'The floor' },
] as const;
