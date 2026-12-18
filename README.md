# iamb4.com

Portfolio site for iamb4: a home page with a filterable work list, a page per project, and a
contact form. Built with Next.js (App Router), Tailwind CSS v4, shadcn/ui and Inter.

## Getting started

This project uses [pnpm](https://pnpm.io); the version is pinned in `package.json`'s
`packageManager` field.

```bash
pnpm install
cp .env.example .env.local   # Resend settings for the contact form
pnpm dev                     # http://localhost:3000
```

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Development server |
| `pnpm check` | Everything a change must pass: lint, typecheck and unit tests |
| `pnpm lint` | Biome: lint, format and import order |
| `pnpm format` | Biome: format all files |
| `pnpm typecheck` | TypeScript, no output |
| `pnpm test:run` | Unit tests once (`pnpm test` watches) |
| `pnpm test:e2e` | Playwright against a production build on port 3100 |
| `pnpm build` | Production build |
| `pnpm images <slug> <file…>` | Convert images to WebP in `public/work/<slug>/` and print an `images:` stub |
| `pnpm screenshots <pr> <label> <base-url> <path…>` | Capture pages at phone and desktop widths for a PR, publish them to the [pr-screenshots](https://github.com/iamb4/pr-screenshots) repo and print Markdown |
| `pnpm tokens` | Regenerate `app/tokens.css` from the Figma variable export |

CI (`.github/workflows/ci.yml`) runs lint, typecheck, unit tests, build and e2e on every PR.

## Content

Projects are Markdown files in `content/work/`, one per project; see
[`content/README.md`](content/README.md) for the fields and how images are laid out.

## Design

Figma is the source of truth for the UI. Tokens are generated from Figma variables and must not
be edited by hand. The workflow, file and node IDs, and component mapping are in
[`CLAUDE.md`](CLAUDE.md) and [`docs/design-sync/`](docs/design-sync/).
