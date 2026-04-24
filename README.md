# Ephemeral Frontend

Frontend for Ephemeral, built with React, Vite, TypeScript, Tailwind CSS, Zustand, React Router, and i18next.

The UI follows `DESIGN.md`, with theme tokens centralized in `src/index.css` and user-facing text kept in translations.

## Stack

- React + Vite
- TypeScript
- Tailwind CSS
- Zustand
- React Router
- i18next

## Structure

- `src/components` shared UI primitives and helpers
- `src/core` app-wide config, stores, and i18n
- `src/features` feature-scoped pages, components, APIs, stores, and schemas
- `src/lib` utilities
- `src/index.css` design tokens and global styles

## Run

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Notes

- The frontend is feature-based and keeps backend contracts strict.
- Shared copy and labels are centralized through i18n.
- Visual work is aligned with the warm parchment / sage / olive system from `DESIGN.md`.
