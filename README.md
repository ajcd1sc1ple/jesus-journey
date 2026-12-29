# The Jesus Journey — PWA

A mobile-first, installable, offline-ready web app that walks through the life of Jesus **one day at a time**.

**Live:** https://jesus-journey.vercel.app · **Code:** https://github.com/ajcd1sc1ple/jesus-journey

Built as a modern re-imagining of the Jesus Journey pages at [mash160k.com/jesus-journey](https://www.mash160k.com/jesus-journey) (M.A.S.H. — Motivated Army Seeking Heaven).

---

## What's inside

- **Today** — the day you're on, tied to a real calendar. Start today and a new day opens each morning (or switch on *Free explore* in **You** to walk ahead).
- **Day page** — full-bleed hero, the day's setting, three audio tracks (journey audio · ambient *Sounds of First Century Israel* · devotional music), today's location on the map, Scripture, a swipeable "Wayside" gallery with lightbox, the journey video and the full devotional.
- **The Journey** — all 30 published days across 4 chapters, with progress, locks and "opens on" dates.
- **The Map** — a hand-drawn SVG map of the land with every stop on the route. Tap a pin to see where Jesus is that day.
- **You** — progress ring, days walked, streak, chapters, pacing, appearance (light / dark / auto), install, reset.
- **PWA** — web app manifest, icons (incl. maskable), service worker precaching the whole app shell + all images, runtime caching for audio, offline playback of anything you've played, install prompt, iOS "Add to Home Screen" instructions, media-session (lock-screen) controls.

No build step, no dependencies, no framework. Plain HTML/CSS/JS.

## Run locally

```bash
cd jesus-journey
python3 -m http.server 8080
# open http://localhost:8080
```

Any static server works. Service worker + install require `http://localhost` or HTTPS.

## Deploy

Upload the whole folder to any static host with HTTPS:

- **Netlify / Cloudflare Pages / Vercel** — drag & drop the folder, no config needed.
- **GitHub Pages** — push the folder and enable Pages. `.nojekyll` is included.
- Works from a sub-folder path too (all URLs are relative and routing is hash-based, e.g. `…/#/day/3`).

## Project layout

```
index.html            app shell, meta, manifest link, fonts preload
app.css               design system + all views
app.js                router, state, views, audio player, lightbox, map, PWA glue
data/days.js          ALL content (window.JOURNEY_DATA) — the only file to edit for content
img/                  day heroes (dN-hero), list covers (dN-card), music art (dN-music), gallery (gN-i)
audio/                dN-journey.mp3 · dN-music.mp3 · dN-ambient.mp3
fonts/                Fraunces (display) + Inter (UI), woff2, bundled for offline
icons/                app icons (192, 512, maskable, apple-touch, favicon)
manifest.webmanifest  PWA manifest
sw.js                 service worker (precache list + version at top)
```

## Content status

Sourced from the public Jesus Journey pages on mash160k.com (July 2026 harvest):

| Days | Status |
| --- | --- |
| 1–9 | Full content: summary, Scripture, gallery, 3 audio tracks, video, devotional |
| 10–30 | Titles, subtitle, location, cover art and map pin — shown as **"being prepared"** |
| 31–180 | Not yet published; the app shows "Chapter 5 — coming soon" and totals to 180 |

Day 10 has a map pin; days 11–30 have no location pin yet, so they don't appear on the map.

## Adding or editing a day

Everything is in `data/days.js`. Each day looks like:

```js
{
  n: 11,
  title: "Behold The Lamb Of God",
  subtitle: "John Points To Jesus",
  chapter: 2,
  location: "Bethany Beyond Jordan",     // null if unknown
  hebrew: "יומא ...",                    // optional decorative day name
  summary: "…",                          // one-paragraph setting
  scripture: "John 1:29- …\n\nJohn 1:35- …",   // paragraphs separated by blank lines; "Book 1:2" refs are auto-styled
  devotionTitle: "…",
  devotionBody: "…",                     // paragraphs separated by blank lines; paragraphs in “quotes” render as verse blocks
  musicTitle: "…",                       // title of the devotional music piece
  ambientTitle: "…",                     // "Sounds of First Century Israel" track title
  pin: { x: 75, y: 65 },                 // % position on the map (x: 0–100 west→east, y: 0–100 north→south) or null
  ready: true,                           // false → "being prepared" screen
  hero: "img/d11-hero.webp",             // 3:2 landscape, no text baked in (used on day page + Today card)
  card: "img/d11-card.webp",             // optional smaller cover for list rows / map card
  musicImg: "img/d11-music.webp",
  video: "https://player.mediadelivery.net/embed/…",   // Bunny stream embed URL without query
  audio: { journey: "audio/d11-journey.mp3", music: "audio/d11-music.mp3", ambient: "audio/d11-ambient.mp3" },
  gallery: [ { img: "img/g11-0.webp", title: "…", desc: "…" } ]
}
```

After adding files, add them to the `PRECACHE` list in `sw.js` and bump `VERSION` so installed devices pick up the update. Chapters and their titles/blurbs live in `chapters` at the top of the same data object.

## Design notes

- **Palette** — warm parchment, ink and gold (light) / espresso and gold (dark). All tokens at the top of `app.css` (`:root` and `html[data-theme="dark"]`).
- **Type** — Fraunces (display, reading) + Inter (UI). Bundled locally.
- **Mobile first** — floating glass dock, safe-area insets, bottom sheets, swipe lightbox, 44px+ touch targets. On ≥900px it becomes a centered reading column with a side rail.
- **Motion** — view transitions, scroll reveals, parallax hero, equaliser animation; all disabled under `prefers-reduced-motion`.

## Credits & before publishing

- Content, photography, audio and video: **M.A.S.H. — Motivated Army Seeking Heaven**, [mash160k.com](https://www.mash160k.com/jesus-journey). The imagery and audio were pulled from the public site for this prototype — confirm you have the rights to reuse them before going live.
- App icon, map and UI are original to this project.
