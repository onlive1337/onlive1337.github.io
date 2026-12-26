# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start dev server at http://localhost:3000
- `npm run build` — static production build, emitted to `out/` (this is what gets deployed)
- `npm run lint` — ESLint (Next.js core-web-vitals + typescript configs)
- `npm run start` — serve a production build (rarely used; the site is statically exported)

There is no test suite. Type checking happens via `next build` / `npx tsc --noEmit` (tsconfig has `noEmit`).

## Architecture

This is a **statically-exported** Next.js 16 / React 19 portfolio site (`output: 'export'`, `typedRoutes: true`, `reactCompiler: true` in `next.config.ts`), deployed to GitHub Pages via `.github/workflows/deploy.yml` on every push to `main`. The custom domain is in `CNAME` and `public/CNAME` (`onswix.me`).

### Critical: there is no server runtime

Because the site is a static export, **all real-time data (Koito music, Steam, Discord, GitHub) is fetched client-side at runtime from a separate external API**, not from Next.js. That API base URL lives in `src/utils/api.ts` (`API_BASE_URL`, overridable with `NEXT_PUBLIC_API_URL`) and points to `https://api.onswix.me/api`.

### Routing & Layout

- `src/app/layout.tsx` renders `ThemeProvider`, dot-grid `Background`, and persistent `Navigation` (`/` · `/experience` · `/portfolio` · `/resume`).
- `/` (`src/app/page.tsx`) is a compact single-column page featuring the `onswix` Dev / System Status Card (`Hero`) plus stacked `NowPlaying` (Koito) and `Gaming` (Steam) cards tinted from their artwork.
- `/experience` (`src/app/experience/page.tsx`) renders `Experience` and `Technologies`.
- `/portfolio` (`src/app/portfolio/page.tsx`) renders pinned GitHub repos from `GET /api/github`.
- `/resume` (`src/app/resume/page.tsx` → `src/components/Resume.tsx`) renders a printable A4 resume using native `@media print` + `window.print()`, sharing data from `src/data/profile.ts`.

Inner pages share the home page's compact look: `max-w-2xl` width and the status-bar `Panel` (`src/components/ui/Panel.tsx`) with hairline-divided rows. The resume is compact on screen and switches to the A4 sheet only via `print:` variants; phone-only rules use the custom `narrow:` variant, which never matches print.

### Theming (Monochrome Light / Dark)

The site uses a pure monochrome design system (no Material You 3 Expressive / `@material/web`):
- `src/app/globals.css` uses Tailwind v4 (`@import "tailwindcss"` + `@theme`) with semantic monochrome tokens (`bg`, `surface`, `surface-subtle`, `surface-elevated`, `border`, `border-strong`, `fg`, `fg-muted`, `fg-subtle`, `accent`, `accent-fg`) powered by `color-scheme` and `light-dark()` with `prefers-color-scheme` and `.light`/`.dark` fallbacks.
- `ThemeProvider.tsx` wraps `next-themes` (`defaultTheme="system"`, `enableSystem={true}`); `ThemeToggle.tsx` follows the 2-state system-aware toggle pattern with circular View Transitions.
- `NowPlaying` and `Gaming` use their blurred artwork as the card background under a theme scrim (`.ambient-card` in `globals.css`, `AmbientImage`); without artwork they fall back to `IdleCard`.

### Conventions

- Import alias `@/*` → `src/*`.
- `cn()` in `src/utils/cn.ts` (clsx + tailwind-merge) for conditional classNames.
- Shared types in `src/types/index.ts`.
- Animations use `framer-motion`.
