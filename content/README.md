# Project content

One Markdown file per project in `content/work/`. The file name is the URL:
`clarity.md` → `/work/clarity`. Images go in `public/work/<slug>/`:
`pnpm images <slug> <file…>` converts them to WebP there and prints an `images:` list to paste in.

Projects left off the site live in `content/drafts/`. Nothing reads that folder, so they have no
page, whatever their `date`, and the tests don't check them. To use one, move its file to
`content/work/`; its images stay in `public/work/<slug>/`.

Run `pnpm test:run` after editing: it checks every file in `content/work/` (dates, categories, that images exist,
and so on) and says which one is wrong.

```markdown
---
project: Clarity                 # the title
client: Clarity RCM
date: '2026'                     # 'YYYY', 'YYYY-MM' or 'YYYY-MM-DD', in quotes. No date = draft (hidden).
startDate: '2025'                # optional, for work spanning several years
order: 1                         # optional: position among projects with the same date, lowest first
role:
  - Designer
  - Engineer
categories:                      # design, engineering, identity, apparel
  - design
  - engineering
summary: >-                      # one or two sentences: the home card and the page's lead
  Billing and revenue cycle tools for dermatology practices.
cover:                           # the home card, More work tile and top of the page
  src: /work/clarity/practice-analytics-trends.webp
  alt: Practice Analytics dashboard   # required: describes the image
  focus: 100% 50%                # optional: which part to keep when cropped (x% y%)
images:                          # the gallery, in order
  - src: /work/clarity/claims.webp
    alt: Claims table
    caption: Optional line under the image
  - src: /work/clarity/tasks.webp
    alt: Tasks table
    note:                        # makes a numbered "spread": image beside this note
      title: The admin app
      text: A short note on this part of the work.
  - src: /work/clarity/users.webp
    alt: Users
    layout: full                 # optional override: full, pair or spread
liveUrl: null                    # or 'https://…'
status: null                     # live, offline or null
collaborators:
  - name: Upperquad
    role: Agency
tools:                           # shown under the project's details; [] hides the entry
  - React
oldUrl: null                     # the old iamb4.com page, if there was one
---

The description, in normal Markdown: paragraphs, **bold**, [links](https://example.com),
lists and `##` headings.
```

## How images are laid out

The page picks a layout from each gallery image's shape, so any number of images works:

- **Wide** images go full width, uncropped.
- **Two tall** images in a row sit side by side (cropped to 3:4).
- A **tall** image with no tall neighbour sits alone in the middle.
- An image with a **note** becomes a numbered spread, alternating sides.

`layout` on an image overrides the choice.
