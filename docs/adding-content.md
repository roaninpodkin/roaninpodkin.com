# Adding content

Every piece of content is a file with a schema. If a field is missing or wrong, the build fails and tells you which one.

## An article

Create `src/content/articles/<slug>/index.md`. The folder name is the URL, at the site root: `/<slug>/`. Pick it once and never rename it.

```md
---
title: 'Owners Buy Trust, Not the Cheaper Install' # under 60 characters is best, 70 max
description: 'One or two plain sentences, 50 to 170 characters. Shown on cards and in search.'
date: 2026-08-30 # the real publish date
updated: 2026-11-30 # only when you change it later
topics: ['trust-first-sales'] # first one is the branch it hangs on
people: ['jason-amato', 'dennis-yu'] # only people with a page in src/content/people
cover: ../../../assets/articles/roanin-bierstadt-sign-rotated.jpg # a real photo
coverAlt: 'Roanin Podkin at the Mt Bierstadt 14,065 handwritten sign'
media: # optional: the recording this was written from
  - { kind: 'descript', id: 'qpNMhlAV3l4', duration: '22:15', title: 'Airport interview' }
---

Write from the recording. First person. Open by answering the title.

![Alt text that says who, where, when](../../../assets/articles/photo.jpg)
_A caption on the line right under the image._

## A heading with real content under it

Link people to their own site the first time you name them, and to this site with root-relative links like [the hike](/hiked-a-14er-with-jason-amato/).
```

`media` kinds: `descript` (id from `share.descript.com/view/<id>`), `youtube` (video id), `video` (a file in `public/video/` or a URL).

Checklist before the pull request:

- Written from a real recording or a real event. Names and numbers checked against it.
- At least 200 words, one idea, one URL per recording.
- Links up to its topic (automatic, through `topics`) and to at least one other article.
- Sales articles link to `/for-owners/` where it fits.

## A person

Create `src/content/people/<slug>/index.md`. Only people Roanin has a first-hand connection with.

```md
---
name: Jason Amato
role: Home-services keynote speaker and business strategist # their words, from their site
relationship: One sentence on how you know each other.
description: Meta description, 50 to 170 characters.
site: https://jasongamato.com/
sameAs: [] # their official profiles
photo: ../../logbook/bierstadt-aug-2026/00-summit-crew.jpg # a photo of the two of you
photoAlt: Who is in the photo, where, when
theirPages: # pages they published about Roanin
  - { label: 'Title of their page', url: 'https://…' }
order: 2
---

How you met, with dates. What you did together. What you took from them. Link the articles.
```

Then add the person's slug to the `people` list of every article that involves them.

## A topic

Topics are the branches of the site. Keep them between three and seven. Add one only when there are at least three pieces to hang on it.

Create `src/content/topics/<slug>.md` with `title`, `tagline`, `description` and `order`, then a few paragraphs on where Roanin stands.

## A story chapter

Chapters of the life story live in `src/content/stories/<slug>/index.md` and appear as islands on the sea chart. See an existing one for the fields. Give each a `topics` entry.

## Photos

Open a GitHub issue with the **Add photos** template. See the README.

## A recording with no article yet

Do not publish a page for it. Add it to the list in `docs/blueprint.md` under the content plan.
