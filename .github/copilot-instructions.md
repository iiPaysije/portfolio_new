# Copilot Instructions for AI Agents

## Project Overview
This is a Next.js portfolio project. The main entry point is `src/app/page.tsx`, with global styles in `src/app/globals.css`. The project structure follows Next.js conventions, but custom assets are stored in `public/`.

## Architecture & Key Files
- **Pages & Layouts:**
  - `src/app/page.tsx`: Main portfolio page.
  - `src/app/layout.tsx`: Root layout for all pages.
  - `src/app/globals.css`: Global styles.
- **Assets:**
  - SVGs and icons are in `public/`.
- **Config Files:**
  - `next.config.ts`: Next.js configuration.
  - `eslint.config.mjs`, `postcss.config.mjs`, `tsconfig.json`: Linting, CSS, and TypeScript configs.

## Developer Workflows
- **Start Dev Server:**
  - `npm run dev` (see `README.md`).
- **Build:**
  - `npm run build` (standard Next.js build).
- **Lint:**
  - `npm run lint` (uses ESLint config).
- **No custom test or debug scripts detected.**

## Patterns & Conventions
- **File Naming:**
  - Follows Next.js app directory structure.
- **Styling:**
  - Uses global CSS in `globals.css`.
- **TypeScript:**
  - All source files are TypeScript (`.tsx`, `.ts`).
- **SVG Usage:**
  - SVGs are imported from `public/` for use in React components.

## Integration Points
- **External Dependencies:**
  - Managed via `package.json` (Next.js, ESLint, PostCSS, etc.).
- **No custom API or backend integration detected.**

## Examples
- To add a new page, create a new file in `src/app/` (e.g., `about.tsx`).
- To add a new asset, place it in `public/` and reference it in your components.

## Quickstart
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

---
**If any conventions or workflows are unclear, please request clarification or provide feedback for updates.**
