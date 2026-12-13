# abble.si

The website for abble, the fastest way to talk to your AI agents, all from the fn key on your Mac.

Built with Next.js 16 and React 19. Posts are Markdown files.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Layout

```
content/blog       blog posts, one Markdown file each
content/vs         comparison pages
public/covers      post covers, 720 by 450, in blog and vs folders
public/banners     post banners, 2240 by 880, in blog and vs folders
public/og          share image backgrounds, one per topic, plus the notch
public/apps        Claude's icon for the hero
public/notch       notch screenshots from the app
public/panels      panel screenshots from the app
public/people      early users' photos, one per handle
public/sky         the hero's sky backgrounds
sheets/webhook.gs  Google Apps Script that saves sign ups to a sheet
src/app            pages and routes
src/components     home, blog, layout and ui pieces
src/lib            content loading, prices, SEO and site details
```

## Writing a post

Add a Markdown file to `content/blog` or `content/vs`. The file name is a short key, one lowercase word. The front matter sets the address:

```yaml
---
slug: wispr-flow-alternatives
title: The best Wispr Flow alternatives for Mac
description: One or two sentences, 140 to 155 characters.
keyword: wispr flow alternatives
cluster: rivals
date: "2026-12-11"
faqs:
  - q: A question
    a: Its answer.
---
```

When you change a post later, add `updated: "YYYY-MM-DD"` under `date` so the byline and sitemap show it.

Clusters are listed in `src/lib/content.js`. Add a cover to `public/covers/blog/<key>.webp` and a banner to `public/banners/blog/<key>.webp`. The build stops if either is missing. Set `draft: true` to hide a post and `featured: true` to put it at the top of the blog.

## Sign ups

The form posts to `/api/signup`, which adds a row to a Google Sheet.

1. Open the sheet, then Extensions, then Apps Script, and paste `sheets/webhook.gs`.
2. In Project settings, add a script property `SECRET` with a long random value.
3. Deploy it as a web app that runs as you and anyone can reach.
4. On the host, set `SHEET_WEBHOOK_URL` to the web app address and `SHEET_SECRET` to the same secret.

Without them the form says sign ups open soon.

## Deploy

Vercel builds every push to `main`. Set the variables from `.env.example` in the project settings.
