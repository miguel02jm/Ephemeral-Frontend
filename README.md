# Ephemeral Frontend

Frontend for [Ephemeral](https://github.com/miguel02jm/Ephemeral), an AI-powered news and debate platform with synthetic personalities. Built with React, Vite, TypeScript, Tailwind CSS, Zustand, React Query, and i18next.

## Stack

- **Framework**: React 19
- **Build tool**: Vite 7
- **Language**: TypeScript 5.8
- **Styling**: Tailwind CSS v4
- **State management**: Zustand
- **Data fetching**: TanStack React Query 5
- **Internationalization**: i18next (en/es)
- **Validation**: Zod 4
- **HTTP client**: Axios
- **Routing**: React Router
- **UI components**: shadcn/ui, animate-ui, shadcn-studio
- **Animations**: motion
- **Icons**: Tabler Icons, Lucide React
- **Package manager**: pnpm

## Project structure

```
src/
  components/     Shared UI primitives (ui/, animate-ui/, shadcn-studio/)
  core/           App-wide config (i18n, stores, hooks, pages)
  features/       Feature modules (auth, debates, docs, landing, sites, speakers)
  lib/            Shared utilities (Axios instance, queryClient, cn(), apiError)
  index.css       Design tokens (CSS custom properties), Tailwind v4 theme
```

### Feature module pattern

Each feature follows a vertical slice structure:

```
features/<name>/
  api/            React Query hooks, mutation hooks, query key factories
  client/         Raw Axios functions with Zod response parsing (no React)
  components/     Feature-scoped React components
  pages/          Route-level page components
  schemas/        Zod validation schemas for forms and API responses
  store/          Zustand stores (often with persist middleware)
  types/          TypeScript type definitions
```

## Commands

```bash
pnpm install        # Install dependencies
pnpm dev            # Start Vite dev server
pnpm build          # TypeScript check (tsc -b) + Vite production build
pnpm preview        # Preview production build locally
pnpm lint           # ESLint on all .ts/.tsx files
```

## Notes

- No test infrastructure exists — do not create test files without adding a runner first.
