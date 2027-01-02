# abble.si

The website for abble, a Mac app that reads Claude's long answers and just tells you, like a friend. The home page has one job: the waitlist.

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
public/og          share image backgrounds, one per topic
public/apps        Claude's icon
public/meadow      the sky, the field and the flowers, our own 3D renders
src/app            pages and routes
src/components     home, blog, layout and ui pieces
src/lib            content loading, SEO and site details
```

## Waitlist

`src/components/ui/join.js` posts to `/waitlist` on the abble Worker, and after the tap a second time with the answer. To try it here, point `NEXT_PUBLIC_API` at a Worker of your own. `source` is the `ref` or `utm_source` of the visit.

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

Mixpanel, in `src/lib/track.js`. It runs only where `NEXT_PUBLIC_MIXPANEL` (the project token) is set, which is production. Pages, clicks, scrolls and page exits are recorded on their own; the named events are Support Emailed, Waitlist Joined (`place`, `source`) and Waitlist Answered (`use`). The waitlist box is left out of the automatic clicks (`mp-no-track`), and the email is never sent there. Everything after `?` in an address is dropped except `ref` and `utm_`.

## Deploy

Vercel builds every push to `main`. Set the variables from `.env.example` in the project settings.
