# Mostafa & Shadow — Wedding Invitation

A premium, bilingual (English / Arabic) wedding invitation website built with
Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, and
lucide-react.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploying to Vercel

1. Push this project to a GitHub/GitLab/Bitbucket repo (or run `vercel` from
   this folder with the Vercel CLI).
2. Import the repo in [vercel.com/new](https://vercel.com/new).
3. Framework preset "Next.js" is auto-detected — no extra configuration
   needed. Click **Deploy**.

## Editing content

Everything you're likely to want to change lives in **`lib/config.ts`**:

- `siteConfig` — bride/groom names, wedding date & time (ISO, used by the
  live countdown), venue name/location, and the Google Maps link.
- `timelineEvents` — the "Our Story" timeline (date + English/Arabic story
  for each milestone). Add, remove, or reorder entries freely — the layout
  adapts automatically.
- `translations` — every piece of UI copy in English and Arabic, organized
  by section (`nav`, `hero`, `story`, `details`, `countdown`, `guestbook`,
  `footer`).

Theme colors are defined in `tailwind.config.ts` under `theme.extend.colors`
(cream, beige, champagne, ivory, gold) and mirrored for reference in
`siteConfig.theme`.

## Notable implementation details

- **Language switching** is instant and client-side (`components/LanguageProvider.tsx`),
  no page reload. It toggles `<html lang dir>` between `en`/`ltr` and
  `ar`/`rtl`, remembers the visitor's choice in `localStorage`, and swaps the
  Latin display/body fonts for Cairo / IBM Plex Sans Arabic automatically via
  a CSS variable override in `app/globals.css` — no per-component changes
  needed.
- **Guestbook** (`components/Guestbook.tsx`) is fully static: messages are
  stored in the browser's `localStorage` (no backend/database), rendered as
  cards with a live "❤️ N Beautiful Wishes" counter.
- **Countdown** (`components/Countdown.tsx`) computes against
  `siteConfig.weddingDateISO` client-side and switches to the "Today is our
  wedding ❤️" message automatically at zero.
- **Signature motif**: an interlocked "M & S" monogram seal
  (`components/decorative/MonogramSeal.tsx`) recurs at decreasing scale
  through the hero, section dividers, and footer — the site's one recurring
  visual signature, echoing how a couple's monogram recurs across a real
  printed stationery suite.

## Project structure

```
app/
  layout.tsx        Root layout: fonts, metadata, global providers
  page.tsx           Assembles all sections
  globals.css         Tailwind + base styles, RTL font/tracking overrides
components/
  Navbar.tsx, Hero.tsx, StoryTimeline.tsx, WeddingDetails.tsx,
  Countdown.tsx, Guestbook.tsx, Footer.tsx
  LanguageProvider.tsx, LoadingScreen.tsx, ScrollProgress.tsx,
  BackToTop.tsx, CustomCursor.tsx
  decorative/         MonogramSeal, FloralCorner, Divider, FloatingPetals, Sparkles
lib/
  config.ts           Single source of truth for all editable content
```
