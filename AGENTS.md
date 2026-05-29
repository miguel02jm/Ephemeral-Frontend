# AGENTS.md

## Commands

```bash
npm run dev        # Vite dev server
npm run build      # tsc -b && vite build (build FAILS on type errors)
npm run lint       # ESLint on **/*.{ts,tsx}
npm run preview    # Vite preview of production build
```

No test runner, formatter, or standalone typecheck script exists. `build` is the typecheck gate — it runs `tsc -b` first.

## Architecture

Feature-based layout. Each feature owns its full vertical slice:

```
src/
  components/     shared UI: shadcn/ui (ui/), animate-ui/, shadcn-studio/, custom
  core/           app-wide: i18n, stores (settingsStore, uiStore), hooks, pages
  features/       feature modules: auth, debates, docs, landing, sites, speakers
  lib/            shared utilities: axios instance, queryClient, cn(), apiError
  index.css       ALL design tokens (CSS custom properties), Tailwind v4 theme
```

### Feature module pattern (every feature follows this)

```
features/<name>/
  api/            React Query hooks, mutation hooks, query key factories
  client/         raw Axios API functions with Zod response parsing
  components/     feature-scoped React components
  pages/          route-level page components
  schemas/        Zod validation schemas for forms
  store/          Zustand stores (often with persist middleware)
  types/          TypeScript type definitions
```

- `client/` = pure fetch functions (Axios + Zod parse). No React.
- `api/` = React Query `useQuery`/`useMutation` hooks that call `client/` functions.
- Schemas validate both API responses (in `client/`) and form inputs (in `schemas/`).

## Key technical facts

- **Path alias**: `@/*` → `./src/*` (configured in tsconfig + vite)
- **Package manager**: pnpm (pnpm-lock.yaml present), but `npm` scripts are defined
- **Tailwind v4**: configured via `@tailwindcss/vite` plugin, NOT PostCSS. All theme is in `src/index.css` using `@theme inline` and CSS custom properties — no `tailwind.config.ts`
- **shadcn/ui**: style is `radix-nova` (see `components.json`). Component aliases: `@/components/ui`, `@/lib/utils`
- **API client**: `src/lib/axios.ts` — Axios instance with automatic JWT refresh interceptor. Reads `VITE_API_URL` from env. Uses `withCredentials: true` for cookie-based refresh tokens
- **State**: Zustand stores with `persist` middleware (localStorage). Auth store persists `accessToken` + `isAuthenticated`. Settings store persists theme + language
- **Theme**: light/dark via `.dark` class on `<html>`. Theme logic in `App.tsx` useEffect + `settingsStore`
- **i18n**: i18next with `en`/`es` JSON translation files in `src/core/i18n/`. Default: `en`
- **Animations**: `motion` (Framer Motion v12+) with `LazyMotion` + `domAnimation` features
- **Icons**: `@tabler/icons-react` and `lucide-react` both used
- **SVG as components**: `vite-plugin-svgr` — import SVGs as React components

## Design system

Read `DESIGN.md` before any visual work. Key rules:

- **Fonts**: `Micro 5` for headings/buttons (`font-heading`), `JetBrains Mono Variable` for everything else (`font-body`)
- **Colors**: olive/sage palette, NOT typical tech blues. Background is warm parchment `#fdfdf8`, not white
- **Hover signature**: all interactive elements flash `#F54E00` (Ephemeral Orange) on hover
- **Borders**: sage-tinted `#bfc1b7`, not neutral gray
- **Border radius**: 4-6px for most UI, never large rounded corners
- **CSS tokens**: use semantic tokens from `src/index.css` (e.g., `bg-background`, `text-foreground`, `border-border`), not raw hex values
- **Utility classes**: `surface-page`, `surface-panel`, `surface-input`, `retro-button-primary`, `retro-button-outline`, `heading-display`, `heading-section` are pre-defined in `index.css`

## Conventions

- **Strict TS**: `noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly` — unused imports/variables will fail the build
- **verbatimModuleSyntax**: `import type` must be used for type-only imports
- **Zod v4**: uses `zod` v4 (`^4.3.6`), not v3. Schema API may differ from v3 examples
- **No tests**: there is no test infrastructure. Don't create test files without adding a runner first
- **No comments**: don't add code comments unless asked
- **Component libraries**: three layers exist — `ui/` (shadcn base), `animate-ui/` (animated Radix wrappers), `shadcn-studio/` (styled variants). Check which layer to use before adding components
- **Route structure**: routes defined in `App.tsx`. Landing page (`/`) and auth callback (`/auth/callback`) render without sidebar. All other routes get the sidebar shell
- **Auth flow**: OTP-based registration, JWT access tokens, cookie refresh tokens. Auth modal is global (in `App.tsx`), controlled by `uiStore`
- **Error handling**: use `toApiErrorMessage()` from `@/lib/apiError` to extract user-facing messages from Axios errors
