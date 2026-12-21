# Personal Portfolio Website

Minimalist monochrome personal portfolio built with Next.js 16 (`output: 'export'`, `typedRoutes`, React Compiler), React 19, Tailwind CSS v4, and Framer Motion, deployed to GitHub Pages at [onswix.me](https://onswix.me).

## ✨ Features

- **Monochrome Light & Dark Themes:** Pure dark/light surface palette with dot-grid backdrop, system-aware `color-scheme` / `light-dark()`, and circular View Transitions toggle.
- **Dev / System Status Homepage (`/`):** Compact engineering-style profile card with live Discord status, Tashkent clock (`UTC+5`), work/study/base grid, brand-tinted social bar, and dynamic cover-tinted **Koito** (with live progress bar + multi-platform `<dialog>`) and **Steam** cards.
- **Dedicated Pages:**
  - `/experience` — work history, education, and tech stack
  - `/portfolio` — pinned GitHub repositories
  - `/resume` — printable A4 resume with native `@media print` vector PDF export (`window.print()`)
- **SEO:** Open Graph / Twitter metadata, `robots.txt`, and `sitemap.xml` generated statically.

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (`next.config.ts` with `output: 'export'`, `typedRoutes: true`, `reactCompiler: true`), React 19, TypeScript
- **Styling & Motion:** Tailwind CSS v4, `@material/material-color-utilities` (cover tint extraction only), Framer Motion
- **Data Fetching:** SWR polling `https://api.onswix.me/api` via `src/utils/api.ts`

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
