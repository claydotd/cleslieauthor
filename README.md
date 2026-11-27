# C. M. Leslie author site (React + Vite)

Live site: https://cmleslie.scot

## Content admin (Decap CMS)

Edit blog posts and pages in the browser:

**https://agdforms.netlify.app/cmleslie/**

`https://cmleslie.scot/admin/` redirects there. You need write access to this GitHub repo (`claydotd/cleslieauthor`). Saves commit to `main` and GitHub Pages redeploys automatically.

| Collection | Edits |
| --- | --- |
| Blog | `src/content/blogs/*.md` |
| Pages | `src/content/home.md`, `about.md`, `blog-intro.md`, `contact.md`, `portfolio.md`, `press-kit.md` (each has a **Show in navigation** toggle; Home and About also have **Show page image** + image picker) |
| Media | Uploads to `public/images/` (use `/images/...` in Markdown) |

CMS config: [`public/admin/config.yml`](public/admin/config.yml). Keep it in sync with [`agdforms/cmleslie/`](https://github.com/claydotd/agdforms) when collections change. The live UI is hosted on agdforms so Netlify GitHub OAuth can complete (same setup as FoMBL).

## Edit Markdown in Git (fallback)

### Blog posts

Add markdown files to `src/content/blogs`.

Each post must start with frontmatter:

```md
---
title: "Post Title"
date: "2026-09-03"
tags:
  - writing
  - updates
excerpt: "Short summary for the blog list page."
author: "Author Name"
---
```

Filename becomes the URL slug:

- `src/content/blogs/my-new-post.md` → `/blog/my-new-post`

Copy `src/content/blogs/_template.md` for a starter file. Files starting with `_` are ignored by the blog loader.

### Pages

Edit the Markdown files under `src/content/` (home, about, blog-intro, contact, portfolio, press-kit). After a CMS save they may include empty YAML frontmatter; the site strips that automatically.

## Site details

Edit [`src/lib/siteConfig.ts`](src/lib/siteConfig.ts).

## GitHub Pages deployment

Pushes to `main` (including CMS saves) build and deploy via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
