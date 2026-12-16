# Personal Portfolio Website

Personal portfolio website built with Next.js 16 (`output: 'export'`, `typedRoutes`, React Compiler), React 19, Tailwind CSS v4, Framer Motion, and Material You 3 Expressive dynamic theming, deployed to GitHub Pages at [onswix.me](https://onswix.me).

## ✨ Features

- **Material You 3 Expressive Theme:** Runtime CSS-variable scheme generated via `@material/material-color-utilities` with View Transitions dark/light switching and `prefers-reduced-motion` support.
- **Live Integrations** (fetched client-side from `https://api.onswix.me/api` via SWR):
  - **Discord** presence status indicator on the avatar
  - **Koito** now-playing track widget with album artwork fallback
  - **Steam** current or recent gaming activity
  - **GitHub** pinned repositories
- **Printable Vector Resume (`/resume`):** A4 resume view with native `@media print` vector PDF export (`window.print()`).
- **SEO:** Open Graph / Twitter metadata, `robots.txt`, and `sitemap.xml` generated statically.

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (`next.config.ts` with `output: 'export'`, `typedRoutes: true`, `reactCompiler: true`), React 19, TypeScript
- **Styling & Motion:** Tailwind CSS v4, `@material/material-color-utilities`, `@material/web` (`md-ripple`), Framer Motion
- **Data Fetching:** SWR with timeout/retry fetch wrapper (`src/utils/api.ts`)

## 🚀 Local Development

```bash
npm install
npm run dev
```

Available scripts:
- `npm run dev` — start development server at `http://localhost:3000`
- `npm run build` — build static production bundle into `out/`
- `npm run lint` — run ESLint (`eslint .`)

Optional environment variable:
- `NEXT_PUBLIC_API_URL` — override the backend API base URL (defaults to `https://api.onswix.me/api`).

## 📦 Deployment

Automatically built (Node 24) and deployed to GitHub Pages via [deploy.yml](.github/workflows/deploy.yml) on push to `main`. Dependencies and GitHub Actions are kept up to date via [dependabot.yml](.github/dependabot.yml).

## 📄 License

Licensed under the MIT License — see [LICENSE](LICENSE) for details.
