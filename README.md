# Maison Olive — Menu (React + Vite + TS + Tailwind v4)

## Setup
```bash
npm install
npm run dev
```
Build: `npm run build` · Preview: `npm run preview`

## Stack
- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- lucide-react icons

## Structure
- `src/main.tsx` — entry
- `src/components/menu/` — Menu UI
- `src/data/menu.ts` — menu data (swap with backend fetch)
- `src/styles.css` — Tailwind + design tokens

## Backend integration
Replace the static `menu` export in `src/data/menu.ts` with a `fetch()` call returning the same `MenuCategory[]` shape.
