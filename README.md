# blanke.lol

My personal site, built with Next.js and shadcn/ui and hosted on Vercel.

The text and links are in `src/content/site.ts`, the photos in `public/`.

## Blog

Every post is one `.mdx` file in `content/blog/`. The file name becomes the URL
(`content/blog/my-post.mdx` → `/blog/my-post`). Start each file with:

```md
---
title: "My post"
description: "One sentence about it."
date: "2026-12-01"
---
```

A cover (1200 × 630) is generated automatically for every post from its title and
date (`src/app/(blog)/blog/[slug]/cover.png/route.tsx`). It shows on the blog and as
the big preview image when the post is shared (Discord, X, WhatsApp …).

Want your own image for a post instead? Put it in `public/blog/` and add
`cover: "/blog/my-image.jpg"` to the top of the post.

```bash
npm install
npm run dev
```

Pushes to `main` deploy automatically.

## Reactions and views (Neon)

Readers can react to posts, and every post counts its unique readers. Both are stored in a Neon Postgres database.

1. In Vercel: Project → Storage → Create Database → Neon (or add the Neon integration).
This sets `DATABASE_URL` for you.
2. Optional: set `REACTIONS_SALT` to any random string (used to hash visitor IPs).
3. Redeploy. The `reactions` and `views` tables are created automatically on first use.

Without `DATABASE_URL` the reaction buttons and view counts simply stay hidden.

## Newsletter (Loops)

The sign-up line under every post sends emails to Loops.

1. In Loops: Settings → API → create an API key.
2. In Vercel: add `LOOPS_API_KEY` with that key (or `LOOPS_FORM_ID` from a Loops form instead).
3. Redeploy. The sign-up only shows up once one of the two is set.

## "Made by blanke.lol" badge

Files in `public/badge/`:

- `badge.js`: live badge with hover, follows light/dark mode
- `dark.svg` / `white.svg`: static images (READMEs, places without JavaScript)
- `avatar.jpg`: the image used by both

```html
<!-- Badge appears where the script tag is -->
<script src="https://blanke.lol/badge/badge.js" defer></script>

<!-- Or choose the spot and the theme (auto | dark | light) -->
<div data-blanke-badge data-theme="dark"></div>
<script src="https://blanke.lol/badge/badge.js" defer></script>
```

```md
[![Made by blanke.lol](https://blanke.lol/badge/dark.svg)](https://blanke.lol)
```

## Other bits

- "Last pushed" line: GitHub username is `github` in `src/content/site.ts`.
Optional `GITHUB_TOKEN` env var for a higher API rate limit.
- RSS feed: `/feed.xml`
- Every post as plain Markdown: `/blog/<slug>.md` (used by the "Copy for LLM" button)
- 404 page: `src/app/global-not-found.tsx`
- Reaction icons: `src/components/reaction-icons.tsx`
