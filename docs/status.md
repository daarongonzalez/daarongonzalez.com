# Where daarongonzalez.com stands

Status: 2 January 2027. **Start here** in a new session. Update this page
at the end of each piece of work.

## What is live

daarongonzalez.com runs on the Cloudflare Worker `daarongonzalez`, deployed
from `main` by Cloudflare Workers Builds, which is connected to this GitHub repo.
Its result shows on each commit as "Workers Builds: daarongonzalez".

| Route | Page | Content from |
|---|---|---|
| `/` | Home: hero, services, playlist tile, Work, reviews | Sanity, with fallbacks |
| `/about` | About: intro, timeline, approach | Sanity, with fallbacks |
| `/work`, `/work/[slug]` | Projects, workshops, session photos, case studies | Sanity (PR #16) |
| `/blog`, `/blog/[slug]` | Blog | Sanity |
| `/events`, `/events/[slug]` | Events with Luma sign-up | Sanity |
| `/studio` | Sanity Studio | — |

Latest: the ink stamp redesign (PR #22), live since 31 December 2026. It removed
the blue gradient, added white space, and brought in stamped icons (Phosphor)
and more gold on every page. The design rules are in `CLAUDE.md`.

Earlier work: Book a Call points at Cal.com, workshops mixed into Work, the
skills-series thumbnails, drawn play and pause icons on the playlist card.

## Accounts and settings

| What | Value |
|---|---|
| Sanity | Project `ylsopuoz`, dataset `production` |
| Cloudflare Worker | `daarongonzalez`, with KV namespace `SESSION` |
| Booking | Cal.com |
| Playlist card | Reads Spotify's public embed page. No key needed. The format is undocumented and can change; the card shows a fallback if it does |

No GitHub secrets are needed. Cloudflare holds its own access.

## What is left

**To confirm:**

- The README still says images are placeholders. Most real images are now in
  `src/assets/images`. Check which placeholders remain and update the README.

**To build, next:**

- Home and About share one photo. Swap one when a new photo is ready.
