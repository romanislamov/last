# CyberMoon Games Website

A Next.js 15 + Tailwind CSS (v4) site showcasing CyberMoon Games and individual game pages.

## Scripts

- `dev`: Run local dev server with Turbopack
- `build`: Build the app
- `start`: Start the production server
- `export`: Static export to `out/`
- `lint`: Run ESLint
- `lint:fix`: Auto-fix lint issues where possible
- `format`: Run Prettier across the repo

## Tech

- Next.js App Router, TypeScript
- Tailwind CSS v4 via `@tailwindcss/postcss`
- Next Image, metadata for SEO, static export enabled

## Structure

- `src/app/layout.tsx`: Global layout and metadata
- `src/app/page.tsx`: Home page with hero, carousel, and About section
- `src/app/[game]/page.tsx`: Individual game pages using a shared `GamePage` component
- `src/app/components/`: Reusable UI components
- `public/`: Static assets, `robots.txt`, `sitemap.xml`

## Development

1. Install deps: `npm install`
2. Run dev server: `npm run dev`
3. Lint: `npm run lint` (or `npm run lint:fix`)
4. Format: `npm run format`

## Notes

- Static export is enabled in `next.config.ts` (images unoptimized for static hosting).
- Per-page SEO metadata is defined for game pages; update images and descriptions as needed.
- Prettier is configured for consistent formatting.
