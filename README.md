# abble.si

The website for abble: your Mac's notch pings you when your agent needs you, and fn turns your voice into text in any app.

Built with Next.js 16 and React 19. Posts are Markdown files.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` checks that every page builds.

## Layout

```
content/blog       blog posts, one Markdown file each
content/vs         comparison pages
public             the app icon and the mascot, in two sizes each
public/covers      post covers, 720 by 450, in blog and vs folders
public/banners     post banners, 2240 by 880, in blog and vs folders
public/og          share image backgrounds, one per topic, plus the notch
public/apps        Claude's and Grok Build's icons
public/film        the launch film for the hero, wide and small, and its first frame
public/meadow      the sky, the flowers and the old computers, our own 3D renders
public/notch       the notch on a blog banner
public/panels      the question card on a blog banner
public/people      early users' photos, one per handle
src/app            pages and routes
src/components     home, free, blog, layout and ui pieces
src/lib            content loading, prices, SEO and site details
```

The download link and the price come from the abble Worker (`GET /price`); its address is in `src/lib/site.js`. The price, the offer and its end date live in the database's `pricing` row, never in the code; pages show the offer while it runs and drop it within 5 minutes of the end date. Contact and refund claims go to `SITE.email`.

`/free` gives a code for a post on X. The page talks to `src/app/api/free`, which keeps the visitor's cookie and passes everything on to the Worker (`api/src/free.js`), where the rules and the codes are. `FREE_SECRET` is the same in both.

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

## Tracking

Mixpanel, in `src/lib/track.js`. It runs only where `NEXT_PUBLIC_MIXPANEL` (the project token) is set, which is production. Pages, clicks, scrolls and page exits are recorded on their own; the named events are Install Clicked, Command Copied, App Downloaded, Checkout Started, Purchase Completed, Film Sound On, Film Finished, Post Started, Free Key Asked, Free Key Given, Link Emailed and Support Emailed. Everything after `?` in an address is dropped except `ref` and `utm_`, so checkout details never reach it.

## Deploy

Vercel builds every push to `main`. Set the variables from `.env.example` in the project settings.
