# The plan for roaninpodkin.com

This is the working plan for the site: what it is for, how it is laid out, and what is left to do. `AGENTS.md` holds the rules for changing it. `docs/facts.md` holds the facts.

## What the site is for

1. Be the first and clearest result for the name Roanin Podkin, for people and for AI assistants.
2. Be a long-term home for Roanin's personal brand that outlasts any one job.
3. Show who he is: the story, the people, the photos.
4. Help home-service owners trust him enough to book time.

## Five principles

1. **Facts with receipts.** Every claim links to the page, photo or recording that backs it.
2. **Plain structure, personal surface.** Navigation and page layout are conventional. The ocean identity lives in the look, the copy and one signature detail.
3. **One record of Roanin.** One bio, one job title, one Person entry in the code, one set of profiles.
4. **Real things only.** Real photos, real people, real recordings. Articles are written from something that happened.
5. **Addresses are permanent.** A published URL never moves.

## Site map

The site is a tree. The trunk is who Roanin is. The branches are the topics, plus the page for home-service owners. The leaves are the articles and story chapters, each filed under one branch. The roots are proof on other sites.

| Page                               | Address                                       | Its job                                                 |
| ---------------------------------- | --------------------------------------------- | ------------------------------------------------------- |
| Home                               | `/`                                           | Who Roanin is, with proof, in one scroll                |
| About                              | `/about/`                                     | The record: bio, timeline, values, quick answers        |
| Stories                            | `/stories/`, `/stories/<chapter>/`            | Eight chapters of his life, as the sea chart and a list |
| Blog                               | `/blog/`                                      | Every article, newest first                             |
| Articles                           | `/<article>/` at the top level                | One real story each, with its recording                 |
| Topics                             | `/topics/`, `/topics/<topic>/`                | Where he stands, and everything filed under it          |
| People                             | `/people/`, `/people/<person>/`               | Who he learned from, with a photo of them together      |
| Proof                              | `/proof/`                                     | Quotes, mentions, recordings, and the source of numbers |
| For owners                         | `/for-owners/`                                | Where a home-service owner books time                   |
| Photos                             | `/logbook/`, `/logbook/<album>/`              | The logbook and the world map                           |
| Now                                | `/now/`                                       | What he is focused on, with a date                      |
| Contact                            | `/contact/`                                   | Every way to reach him                                  |
| Topic wheel, Money tree, Site tree | `/topic-wheel/`, `/money-tree/`, `/seo-tree/` | Three maps of the site, built from the content          |
| Accessibility                      | `/accessibility/`                             | What the site does for every visitor                    |

## Home page order

1. Hero: name, one sentence, two buttons, a photo that shows him doing the work or beside someone known
2. Four numbers, each linked to its proof
3. My story: a factual paragraph, then the sea chart
4. What I do: three cards
5. Featured recording, pressed to play
6. Latest writing and the topics
7. What people say, each with where and when
8. Written up by others, real placements only
9. People
10. Photos
11. Say hello

## Topics

| Topic             | Where Roanin stands                                              | Filed under it today    |
| ----------------- | ---------------------------------------------------------------- | ----------------------- |
| Trust-first sales | Owners buy trust. Be in rooms where trust already exists         | 5 articles, 1 chapter   |
| Real proof        | Record what happened and put it where a stranger can check it    | 4 articles              |
| Practical AI      | Teach yourself, test on real tasks, then teach owners one on one | 3 chapters, no articles |
| Life by design    | Values written down, side quests, the note on the wall           | 1 article, 4 chapters   |

Keep between three and seven topics. Add one only when three pieces are ready for it. Practical AI needs articles first.

## The identity

What is fixed:

- The palette, the serif display type, the waves, the dive from surface to floor on the home page.
- The sea chart as the picture of the story. Every island is a real link.
- The depth gauge on the home page as the one signature mechanism. It uses normal scrolling.
- Plain labels first, themed names second: Photos, the logbook. My story, the islands. Topic wheel, the helm.

What stays out: sound that plays by default, scrolling that the page takes over, a guestbook, the water effect on every page.

Guardrails: motion turns off when a device asks for reduced motion. Tan on sand and mid blue on navy do not carry text.

## Search and AI assistants

- All content is in the HTML. Nothing important depends on JavaScript.
- One `Person` in the code with the id `https://roaninpodkin.com/#person`. `/about/` is the profile page. Articles name their author, topic and the people in them.
- The sitemap reports real dates. `robots.txt` is open and names the AI search crawlers.
- `llms.txt` is a short index built from the same data as the pages. It is optional.
- Optimizing for AI answers is the same work as optimizing for search: be indexed, be consistent, be the clearest page about the subject.

## What is left

Before launch:

- [ ] Roanin reads and confirms every new sentence: topic introductions, people pages, the home page story paragraph, number labels, the About timeline and quick answers, the page for owners, article descriptions, the accessibility statement
- [ ] Settle the public job title and use it in `src/consts.ts`, on LinkedIn and everywhere else
- [ ] Choose the hero photo
- [ ] A photo of Roanin with Jason Amato for his page

At launch:

- [ ] Merge to `main` and read the live pages
- [ ] Search Console: submit the sitemap, request indexing for the ten article addresses, check the generative AI setting
- [ ] Bing Webmaster Tools: verify and submit the sitemap
- [ ] Same bio and title on LinkedIn, linking back to the site
- [ ] Branch rules and outside-contributor settings on GitHub

After launch:

- [ ] A YouTube channel, with the two recordings uploaded and captioned, then added to `PROFILES`
- [ ] Transcripts for the recordings
- [ ] One article a week (list below)
- [ ] One analytics setup
- [ ] Speed test on a phone
- [ ] A stage photo for the hero

## The next twelve articles

Working titles, built from facts already on the site. Each needs a recording or Roanin's own writing.

| #   | Working title                                        | Topic             |
| --- | ---------------------------------------------------- | ----------------- |
| 1   | The 90-day look back                                 | Trust-first sales |
| 2   | How I taught myself AI                               | Practical AI      |
| 3   | What I built for La Cumbre Country Club              | Practical AI      |
| 4   | What a fish farm taught me about early warning signs | Practical AI      |
| 5   | What a country club taught me about selling          | Trust-first sales |
| 6   | Number one in September: what I did differently      | Trust-first sales |
| 7   | Why I keep my values written down                    | Life by design    |
| 8   | Four days through the jungle to Teyuna               | Life by design    |
| 9   | Diving with whale sharks in Saleh Bay                | Life by design    |
| 10  | Shaka Spice: the business I let go                   | Life by design    |
| 11  | How this site was built from two recordings          | Real proof        |
| 12  | My first one-minute videos, and what I learned       | Real proof        |
