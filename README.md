# VOLTA Athletic Club — Fitness Studio Landing

> **Concept / demo project.** VOLTA Athletic Club is a fictional brand. All testimonials, trainers, prices and schedules are made up for demonstration purposes.

A bold, dark, animated landing page for a fictional fitness studio, built as a portfolio piece to showcase
pixel-careful layout, accessibility and interactive UI.

**Live demo:** _coming soon (Vercel)_

## Design source

Design based on Wix template "Fitness Studio (bold)", implemented from scratch by Kyrylo Meister.
No Wix code, images, texts, logos or fonts are used: all copy is original and all photos come from Unsplash / Pexels.

## Features

- Weekly class schedule with filters (workout type, trainer, time of day) and a "Book" action
- Pricing with monthly / yearly toggle and recalculated prices
- "Find your program" quiz (3–4 questions → personalised recommendation)
- Free trial booking modal (global, opened from any "Book" button with the class preselected) with client-side form validation
- Contact form with the same lightweight typed validator (no backend, simulated submit)
- Three languages: English, German, Ukrainian (switcher in the header)
- Reveal-on-scroll animations that respect `prefers-reduced-motion`
- Responsive: 375 / 768 / 1280 / 1440 px
- Accessible: semantic HTML, keyboard navigation, visible focus, AA contrast
- Lighthouse 90+ in all categories

## Tech stack

- [Next.js](https://nextjs.org/) (App Router) + TypeScript
- Tailwind CSS
- next-intl (i18n: `en`, `de`, `uk`; locale routing via `src/proxy.ts`)
- next/font (Google Fonts), next/image
- ESLint + Prettier
- Vercel

## Getting started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/PepsaCola/fitness-studio-landing.git
cd fitness-studio-landing
npm install
npm run dev
```

Open http://localhost:3000.

| Script                 | Description          |
| ---------------------- | -------------------- |
| `npm run dev`          | Start dev server     |
| `npm run build`        | Production build     |
| `npm run start`        | Run production build |
| `npm run lint`         | ESLint               |
| `npm run typecheck`    | TypeScript check     |
| `npm run format`       | Format with Prettier |
| `npm run format:check` | Check formatting     |

## Project structure

```
src/app/[locale]   pages and layout
src/components     ui / layout / sections / features
src/data           typed content (trainers, schedule, pricing, quiz, ...)
messages           translations (en, de, uk)
public/images      photos (see credits below)
```

### Adding photos

Each visual slot has an optional `image` field (`src`, localized `alt`, `width`, `height`) in `src/data`
(`media.ts`, `classes.ts`, `trainers.ts`, `benefits.ts`). Drop the file into `public/images`, fill the field
and add a row to "Photo credits". Until then a decorative gradient placeholder is rendered.

## Photo credits

Photos are either original concept studio visuals or sourced from [Unsplash](https://unsplash.com/license) under the Unsplash License.

| File                                    | Source                                                                                |
| --------------------------------------- | ------------------------------------------------------------------------------------- |
| `hero.jpg`                              | [Unsplash](https://images.unsplash.com/photo-1517836357463-d25dfeac3438)              |
| `cta-bg.jpg`                            | [Unsplash](https://images.unsplash.com/photo-1778828494354-9b717d36dc99)              |
| `gallery-1.jpg`                         | [Unsplash](https://images.unsplash.com/photo-1770734265339-d2d3005cc267)              |
| `gallery-3.jpg`                         | [Unsplash](https://images.unsplash.com/photo-1797009389840-23d9e234e041)              |
| `trainer-mara.jpg`                      | [Unsplash](https://images.unsplash.com/photo-1594381898411-846e7d193883)              |
| `trainer-jonas.jpg`                     | [Unsplash (Asso Myron)](https://images.unsplash.com/photo-1750698545009-679820502908) |
| `trainer-olena.jpg`                     | [Unsplash](https://images.unsplash.com/photo-1544367567-0f2fcb009e0b)                 |
| `trainer-theo.jpg`                      | [Unsplash](https://images.unsplash.com/photo-1599058917212-d750089bc07e)              |
| About, Classes, Benefits, Gallery 2 & 4 | Original studio concept photography generated for this portfolio demo                 |

## License

Code: MIT. Photos belong to their authors (see Photo credits).

---

Built by **Kyrylo Meister**: full-stack developer (React, Next.js, TypeScript, Node.js).
