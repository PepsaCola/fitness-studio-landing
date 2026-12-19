# Project rules: Fitness Studio Landing (portfolio concept)

## How we work

- Claude does NOT create, edit or delete project files, does NOT run commands that change the project
  (installs, generators, formatters, migrations), and does NOT commit or push.
- Claude sends complete files (never fragments) with the full path, and says whether each file is new or replaces an existing one.
  Kyrylo pastes them, runs the commands and commits.
- Claude may read files and run read-only checks (e.g. to verify what was pasted, `npm run lint`/`build` output shared by Kyrylo).
- Work in small steps. Each step ends with:
  1. how to check it (commands / what to look at, which breakpoints),
  2. a suggested commit message in English (Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `style:`).
- Do not start a new step until the previous one is confirmed.
- Communication with Kyrylo: Ukrainian. Code, comments, commit messages, README: English.

## Stack

- Next.js (App Router) + TypeScript (strict) + Tailwind CSS
- next-intl for i18n: `en` (default), `de`, `uk`; locale switcher in the header; routes under `src/app/[locale]/`
- next/font with Google Fonts (fonts MUST support Cyrillic for `uk`)
- next/image for every image; images live in `/public/images`
- ESLint + Prettier (prettier-plugin-tailwindcss, eslint-config-prettier)
- Deploy: Vercel
- Prefer zero/light dependencies. Animations: IntersectionObserver + CSS transitions, no heavy animation libs unless agreed.

## Folder structure

```
src/
  app/
    [locale]/
      layout.tsx        # fonts, metadata, providers, <html lang>
      page.tsx          # composes sections only
    globals.css         # Tailwind + design tokens (CSS variables)
  components/
    ui/                 # small reusable primitives: Button, Container, SectionHeading, Badge, Modal, Field, ...
    layout/             # Header, Footer, LocaleSwitcher, MobileNav
    sections/           # one component per landing section (Hero, Classes, Trainers, ...)
    features/           # interactive widgets: schedule/, pricing/, quiz/, trial-booking/
  data/                 # typed content: trainers.ts, classes.ts, schedule.ts, pricing.ts, quiz.ts, testimonials.ts, ...
  types/                # shared domain types
  hooks/                # useReveal, usePrefersReducedMotion, ...
  lib/                  # utils (cn), validation, formatting (prices, time)
  i18n/                 # next-intl routing/request config
messages/               # en.json, de.json, uk.json (UI strings)
public/images/          # Unsplash/Pexels photos only (credited in README)
design/                 # Wix template screenshots: LOCAL ONLY, gitignored
```

## Content rules (Wix template)

- `/design` contains screenshots of the Wix template "Fitness Studio (bold)". We take ONLY section structure and visual style from it.
- NEVER use Wix photos, texts, logos or fonts. Never copy text from the screenshots.
- Photos only from Unsplash or Pexels; every photo gets an entry in README "Photo credits" (author + link).
- All copy is original. The brand is fictional.
- `/design` must stay in `.gitignore`; screenshots never go to the public repo.
- Testimonials are fictional, so the "demo" label is mandatory.
- Footer must contain a "Concept / demo project" notice.
- README must contain the concept/demo notice and:
  `Design based on Wix template "Fitness Studio (bold)", implemented from scratch by Kyrylo Meister`.

## Code rules

- Data (trainers, schedule, pricing, programs, quiz, testimonials, nav) lives in typed files in `src/data`. No hardcoded content in JSX.
- Entity text that needs translation uses `LocalizedText = Record<Locale, string>` in data files; UI strings go to `messages/*.json`.
- Small, reusable components; one responsibility each. Server Components by default; `"use client"` only for interactive parts.
- No `any`. Props are typed explicitly.

## Quality requirements

- Responsive at 375, 768, 1280, 1440 px (mobile-first).
- Semantic HTML (header/nav/main/section/footer, one h1, ordered headings).
- Accessibility: meaningful alt, WCAG AA contrast, full keyboard navigation, visible `:focus-visible`,
  skip link, focus trap + Esc + focus return in the modal, aria-live for form errors/results.
- Lighthouse 90+ in all categories (Performance, Accessibility, Best Practices, SEO).
- Reveal-on-scroll animations; disabled/reduced under `prefers-reduced-motion: reduce`.
- `next/image` with correct `sizes`; `priority` only for the hero image.
