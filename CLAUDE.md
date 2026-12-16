# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start dev server at http://localhost:3000
- `npm run build` — static production build, emitted to `out/` (this is what gets deployed)
- `npm run lint` — ESLint (Next.js core-web-vitals + typescript configs)
- `npm run start` — serve a production build (rarely used; the site is statically exported)

There is no test suite. Type checking happens via `next build` (tsconfig has `noEmit`).

## Architecture

This is a **statically-exported** Next.js 16 / React 19 portfolio site (`output: 'export'`, `typedRoutes: true`, `reactCompiler: true` in `next.config.ts`), deployed to GitHub Pages via `.github/workflows/deploy.yml` on every push to `main`. The custom domain is in `CNAME` and `public/CNAME` (`onswix.me`).

### Critical: there is no server runtime

Because the site is a static export, **all "real-time" data (music, Steam, GitHub) is fetched client-side at runtime from a separate external API**, not from Next.js. That API base URL lives in `src/utils/api.ts` (`API_BASE_URL`, overridable with `NEXT_PUBLIC_API_URL`) and points to a separately-hosted service (`https://api.onswix.me/api`). The Spotify/Steam secrets referenced in the README and in the GitHub Actions `build` env are consumed by **that** external API project, not by this repo — do not assume Next.js API routes or server components fetch them here.

- `src/utils/api.ts` — `fetchFromAPIWithMeta` / `fetchFromAPI`: fetch wrapper with timeout, retries-with-backoff, and content-type validation. All external calls go through this.
- `src/hooks/use-music.ts`, `src/hooks/use-steam.ts` — SWR hooks polling the external API (`refreshInterval`); they wrap the fetch wrapper and normalize the response shape.

### Rendering structure

The above-the-fold page renders directly while below-the-fold sections are code-split via `next/dynamic`:
- `src/app/page.tsx` renders `Navigation`, `Hero`, and `ClientContent`.
- `src/components/ClientContent.tsx` is `"use client"` and lazy-loads the sections (`Technologies`, `Experience`, `Portfolio`, `NowPlaying`, `Gaming`) with fade-in animation helpers from `src/utils/Animations.tsx`.
- Sections live in `src/components/sections/`; layout chrome in `src/components/layout/`.
- `/resume` (`src/app/resume/page.tsx` → `src/components/Resume.tsx`) is a separate page using native `@media print` + `window.print()` for vector PDF export, sharing job/education data from `src/data/profile.ts`.

### Theming (Material You 3)

Theming is **runtime CSS-variable injection**, not static Tailwind colors:
- `ThemeProvider.tsx` wraps `next-themes` (class-based dark mode, system theme disabled) and on theme change calls `applyM3Theme` from `src/utils/m3-theme.ts`.
- `applyM3Theme` generates a full M3 scheme from a single seed color (`DEFAULT_SEED_COLOR` in `ThemeProvider.tsx`) using `@material/material-color-utilities` and writes `--md-sys-color-*` CSS custom properties onto `document.documentElement`.
- `src/app/globals.css` uses **Tailwind v4** (`@import "tailwindcss"` + `@theme` block — there is no `tailwind.config.js`). The `@theme` block maps `--color-md-*` Tailwind tokens to the `--md-sys-color-*` variables, so use classes like `bg-md-surface`, `text-md-on-surface`, etc. To change the palette, change the seed color, not individual colors.

### Conventions

- Import alias `@/*` → `src/*`.
- `cn()` in `src/utils/cn.ts` (clsx + tailwind-merge) for conditional classNames.
- Shared types in `src/types/index.ts`; web-component typings in `src/types/custom-elements.d.ts`.
- Animations use `framer-motion`.

> Keep this file and `README.md` aligned whenever stack or data-flow changes.
