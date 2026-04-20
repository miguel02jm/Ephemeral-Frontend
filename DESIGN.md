# Design System Inspired by Ephemeral Frontend

## 1. Visual Theme & Atmosphere

Ephemeral Frontend uses a deliberate two-layer visual architecture: a semantic Token System and an expressive Retro Layer. The Token System is mode-aware (`:root` + `.dark`) and drives reusable primitives (`background`, `foreground`, `card`, `input`, `border`, `ring`, `destructive`). The Retro Layer is the product voice for high-emphasis modules (Auth, Sidebar, Debates, Speakers, Sites): charcoal surfaces, cream ink, square geometry, strong uppercase typography, and dense bordered panels.

The engineering requirement is controlled coexistence. Semantic components must remain token-based and mode-safe. Retro components may remain dark in light mode, but only through functional retro tokens, never through uncontrolled hardcoded literals mixed into semantic surfaces.

This system is identifiable by its “square editorial panel” rhythm: strong border contrast, mono metadata channels, heading-first controls, and selective blur/shadow in elevated overlays. Hierarchy is produced by tokenized color and border intensity first, then elevation layers.

**Key Characteristics:**
- Dual architecture: Token System (semantic) + Retro Layer (expressive)
- Strict semantic light/dark parity from global CSS variables
- Retro identity anchored to charcoal/cream contrast and R0 corners (`rounded-none`)
- Normalized heading controls using Micro 5 (`font-heading`) with fixed tracking contracts
- Strong interaction-state consistency: `hover`, `focus-visible`, `disabled`, `aria-invalid`
- Depth managed by explicit elevation tiers, not freeform shadows
- Responsive behavior centered on `sm` and `md`, with explicit sidebar collapse/drawer rules

## 2. Color Palette & Roles

### Primary (Brand Hazards)
- **Ephemeral Cream** (`#e8e8c6`): Primary identity accent and semantic `--primary`; used for high-emphasis CTA fills, retro text, and strong borders.
- **Retro Canvas Charcoal** (`#252525`): Primary retro background and dark semantic background.

### Secondary & Accent
- **Muted Gray** (`#878787`): Metadata and secondary informational text.
- **Dark Card Slate** (`#474843`): Dark card surface.
- **Retro Border Alpha** (`rgb(232 232 198 / 0.35)`): Base retro border intensity.
- **Retro Border Strong** (`rgb(232 232 198 / 0.70)`): Active/selected retro borders.
- **Retro Hover Slate** (`#313131`): Hover darkening for retro controls.

### Surface & Background
- **Light App Background** (`#fbf7f4`): semantic `--background` in light mode.
- **Light Card** (`#fefdfb`): semantic `--card` in light mode.
- **Dark App Background** (`#252525`): semantic `--background` in dark mode.
- **Dark Card** (`#474843`): semantic `--card` in dark mode.
- **Input Light** (`#f9f8f4`): semantic `--input` in light mode.
- **Input Dark** (`#252525`): semantic `--input` in dark mode.
- **Overlay Scrim** (`rgb(10 10 10 / 0.8)`): blocking overlays for modal/sheet contexts.

### Neutrals & Text
- **Foreground Light** (`#252525`): semantic `--foreground` in light mode.
- **Foreground Dark** (`#e8e8c6`): semantic `--foreground` in dark mode.
- **Retro Ink** (`#e8e8c6`): default retro text color on dark retro surfaces.
- **Retro Muted Ink** (`#e8e8c6` with alpha): secondary retro labels/help text.
- **Inverted Control Text** (`#252525`): text on cream-filled CTA surfaces.

### Semantic & Accent
- **Destructive** (`#ff4d5b`): canonical error/destructive token.
- **Success/Warning Families**: emerald and amber utility ramps for status messaging.
- **Debate Emotion Palette**: reserved for emotion visualization in debates.

Normalized functional aliases for retro hardcoded values:

```css
/* Recommended extension in src/index.css */
:root,
.dark {
  --color-retro-canvas: #252525;
  --color-retro-ink: #e8e8c6;
  --color-retro-border: rgb(232 232 198 / 0.35);
  --color-retro-border-strong: rgb(232 232 198 / 0.70);
  --color-retro-panel: rgb(37 37 37 / 0.90);
  --color-retro-panel-hover: #313131;
  --color-retro-glow: rgb(232 232 198 / 0.25);
  --color-retro-scrim: rgb(10 10 10 / 0.80);
}
```

### Gradient System
Decorative gradients are not part of the base UI language. Gradient usage is constrained to media legibility overlays (for example, top-to-bottom dark overlays on image cards). Gradients must not replace semantic surface tokens.

## 3. Typography Rules

### Font Family
- **Micro 5** (`@fontsource/micro-5`): mapped to `--font-heading`; used for display/control identity in retro contexts.
- **Geist Variable** (`@fontsource-variable/geist`): mapped to `--font-sans`; global semantic UI default.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|---|---|---|---|---|---|---|
| Hero Display | Micro 5 | `text-5xl` to `text-6xl` | 700-900 | `leading-none` | `0.14em` | Major section heroes |
| Section Heading | Micro 5 | `text-2xl` to `text-5xl` | 700-900 | `leading-none` | `0.12em` | Screen-level headings |
| Control Label | Micro 5 | `text-xs` to `text-sm` | 700-900 | `leading-none` | `0.12em` | Buttons/tabs in retro layer |
| Meta Label | Micro 5 | `text-[10px]` to `text-xs` | 700 | `leading-none` | `0.10em` | Micro labels and tags |
| Body Core | Onest | `text-sm` to `text-base` | 400-600 | 1.4-1.6 | default | Form and content text |
| Metadata Mono | Mono | `text-[10px]` to `text-xs` | 500-700 | 1.2-1.4 | `0.08em` to `0.24em` | Time/status/technical labels |
| Semantic UI Default | Geist | framework default | 400-600 | default | default | Primitive baseline |

### Principles
- **`font-heading` is normalized, not freeform.** Heading usage must follow one of four fixed scales: `heading-display`, `heading-section`, `heading-control`, `heading-meta`.
- **Retro buttons always use `heading-control`.** No per-screen custom tracking values.
- **Body readability belongs to Onest.** Avoid `font-heading` in long-form text.
- **Mono is a metadata channel.** Use for labels/status/time, not primary narrative content.
- **Semantic typography stays tokenized.** Default content should resolve through semantic foreground tokens.

### Note on Font Substitutes
If Micro 5 is unavailable, use a narrow display fallback and reduce tracking slightly for micro labels (about `-0.01em`) to avoid over-spacing. Onest and Geist can be substituted with equivalent variable sans families with minimal layout impact when line-height contracts are preserved.

## 4. Component Stylings

### Buttons

**Primary - Semantic Button**
- Variables: `--primary`, `--primary-foreground`, `--ring`
- Base classes: `rounded-lg h-8 px-2.5 border border-transparent text-sm font-medium`
- Hover: `hover:bg-primary/80`
- Focus: `focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50`
- Disabled: `disabled:opacity-50 disabled:pointer-events-none`

**Primary - Retro CTA**
- Variables: `--color-retro-ink`, `--color-retro-canvas`, `--color-retro-border`
- Base classes: `rounded-none h-10..h-12 px-4 border`
- Typography: `font-heading uppercase leading-none tracking-[0.12em]`
- Hover: retro panel darkening or ink alpha treatment
- Focus: semantic ring + strong retro border token
- Disabled: semantic disabled contract

**Secondary - Retro Outline**
- Background: transparent or retro panel alpha
- Text: `var(--color-retro-ink)`
- Border: `var(--color-retro-border)`
- Radius: `rounded-none`
- Hover: low retro ink wash

**Destructive Variants**
- Semantic destructive keeps token contract (`destructive` + alpha ramps)
- Retro destructive keeps retro geometry + destructive semantics with AA contrast

### Cards & Containers

**Semantic Card Layer**
- `bg-card text-card-foreground border-border`
- Radius: `rounded-lg` or `rounded-xl`
- Use: neutral reusable surfaces

**Retro Feature Panel**
- Variables: `--color-retro-panel`, `--color-retro-border`, `--color-retro-ink`
- Base: `rounded-none border bg-[var(--color-retro-panel)] text-[var(--color-retro-ink)]`
- Optional: `backdrop-blur-md` only in approved elevation tiers

**Speaker/Debate Emphasis Card**
- Square geometry (`rounded-none`)
- Selected state through border-strong + glow token
- Motion emphasis via scale/opacity/brightness, not arbitrary color drift

### Inputs & Forms
- **Semantic Input Contract** (`components/ui/input.tsx`):
  - `h-8 w-full rounded-lg border border-input px-2.5 py-1`
  - `focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50`
  - `aria-invalid:border-destructive aria-invalid:ring-destructive/20`
  - `disabled:bg-input/50 disabled:opacity-50`
- **Retro Input Override**:
  - `rounded-none`
  - `bg-[var(--color-retro-panel)]`
  - `text-[var(--color-retro-ink)]` with muted retro placeholders
  - preserve semantic focus ring behavior
- **Autofill**: remains normalized via global autofill token mapping.

### Navigation
- Sidebar/nav uses semantic sidebar tokens plus retro visual rules in product modules.
- Nav items must define explicit `default`, `hover`, `active`, `focus-visible` states.
- Active state uses stronger border and higher ink-alpha background.
- Sidebar trigger behavior must preserve collapse motion and keyboard focus visibility.

### Image Treatment
- Use ratio-preserving containers and `object-cover`.
- Apply dark overlays where needed for text legibility.
- Preserve role-based geometry (`rounded-none` retro cards, `rounded-full` avatars).
- Hover effects on media must not reduce readable contrast.

### StoryStream Timeline Item (Distinctive)
Ephemeral equivalent: **Retro Stream Panel Item** in debates/speakers activity flows.

- Square panel shell with retro border hierarchy
- Mono/uppercase metadata rail for status and time
- Primary title in normalized `font-heading`
- Optional media block with controlled dark overlay
- Selected state through tokenized border intensity + glow

## 5. Layout Principles

### Spacing System
- Primary spacing rhythm: `2, 3, 4, 5, 6, 8, 10, 12`.
- Inline controls: `gap-2` or `gap-3`.
- Form/panel groups: `gap-4` or `gap-6`.
- Section spacing: `py-6` minimum, `py-10` desktop preferred.
- Dense metadata clusters should remain compact without harming readability.

### Grid & Container
- App shell: Sidebar + Content with structural pivot at `md`.
- Debates: split layout in `md+` (`68/32`), stacked below `md`.
- Settings/Sites: centered constrained containers (`max-w-3xl` to `max-w-6xl`).
- Sidebar dimensions: desktop `16rem`, icon rail `3rem`, mobile drawer `18rem`.

### Whitespace Philosophy
Whitespace is functional segmentation, not decorative minimalism. Ephemeral uses framed panel groups with controlled macro gaps to separate interaction zones, while preserving high-density micro-layouts for metadata and controls.

### Border Radius Scale
- **R0 (`rounded-none`)**: retro identity panels and retro CTAs
- **R1 (`rounded-[4px]`)**: micro-controls only
- **R2 (`rounded-lg`)**: semantic controls baseline
- **R3 (`rounded-xl` / `rounded-2xl`)**: semantic container surfaces
- **R4 (`rounded-full` / pill)**: avatars, badges, switches

Precedence: retro context enforces R0; semantic primitives default to R2 unless explicitly promoted to R3/R4 by component contract.

## 6. Depth & Elevation

| Level | Treatment | Use |
|---|---|---|
| L0 | Flat surface, no elevation effect | Base canvas and neutral sections |
| L1 | Border-only separation | Semantic inputs/cards |
| L2 | Focus ring layer (`ring-3`) | Keyboard and accessibility focus |
| L3 | Soft panel elevation | Static retro panel containers |
| L4 | Medium elevation + optional blur | Dropdown/popover surfaces |
| L5 | Mid-high overlay tier | Floating sidebar states |
| L6 | High elevation + controlled blur | Dialog/sheet content |
| L7 | Scrim + backdrop | Blocking overlays |
| L8 | Critical float tier | Toast/high-priority floating UI |

Depth must follow explicit z-index/elevation policy. Heavy shadows are restricted to dark retro overlays; light-mode surfaces must preserve legibility and avoid atmospheric over-shadowing.

### Decorative Depth
- Allowed: border emphasis, focus rings, constrained blur in elevated layers.
- Allowed with restrictions: heavy shadow in dark retro overlays only.
- Not allowed: unconstrained blur/shadow on light semantic surfaces.

## 7. Do's and Don'ts

### Do
- **Do** keep Token System and Retro Layer ownership explicit per component.
- **Do** migrate retro hardcoded values to functional retro tokens.
- **Do** enforce radius hierarchy and precedence rules.
- **Do** use normalized `font-heading` scale for retro controls.
- **Do** preserve full interactive-state matrix (`hover`, `focus-visible`, `disabled`, `aria-invalid`).
- **Do** maintain semantic token parity across light/dark modes.
- **Do** validate contrast when alpha overlays or blur are introduced.

### Don't
- **Don't** mix semantic backgrounds with hardcoded retro text in the same component.
- **Don't** add new one-off hex values for retro components.
- **Don't** use arbitrary `font-heading` tracking values by screen.
- **Don't** mix R0 and R3 geometry without explicit design rationale.
- **Don't** apply heavy blur/shadow on light surfaces outside elevation rules.
- **Don't** remove focus-visible behavior from keyboard paths.

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| Small Mobile | <640px | Single-column stacks, full-width actions, compact panel spacing |
| Mobile / Tablet Edge | 640-767px | Gradual spacing/type density increase |
| Tablet Core | 768-1023px | Major structural shift: split layouts + desktop sidebar logic |
| Desktop | >=1024px | Dual-pane composition and expanded rails |
| Large Desktop | >=1280px | Wider grids and larger macro spacing |

`md` is the principal structural breakpoint and must remain stable.

### Touch Targets
- Primary actions: `h-10` minimum, `h-12` recommended.
- Icon actions: minimum effective area equivalent to `size-8`.
- Focus-visible states remain mandatory for keyboard/touch-keyboard navigation.

### Collapsing Strategy
- Sidebar collapses from full width to icon rail, then becomes drawer on mobile.
- Split feature layouts stack below `md`.
- CTA groups collapse from inline rows to full-width vertical stacks.
- Type and spacing compress before reducing hierarchy signals.

### Image Behavior
- Preserve aspect ratios and readability overlays across breakpoints.
- Keep role-based clipping behavior by component type.
- Avoid hover-only critical information on mobile.
- Keep performance-safe loading defaults (`lazy` below first fold where applicable).

## 9. Agent Prompt Guide

### Quick Color Reference
- **Primary CTA**: Ephemeral Cream (`#e8e8c6`)
- **Semantic Background (Light)**: `#fbf7f4`
- **Semantic Background (Dark)**: `#252525`
- **Retro Canvas Token**: `--color-retro-canvas`
- **Retro Ink Token**: `--color-retro-ink`
- **Destructive**: `#ff4d5b` (`--destructive`)
- **Retro Border Token**: `--color-retro-border`
- **Focus Ring**: `--ring` via `ring-ring/50`

### Example Component Prompts
1. *"Create a retro panel container for Ephemeral using only token variables (`--color-retro-panel`, `--color-retro-ink`, `--color-retro-border`), square corners (`rounded-none`), and explicit hover/focus/disabled states."*
2. *"Design a semantic primary button aligned with the UI primitive contract: `rounded-lg`, `h-8`, `bg-primary`, `text-primary-foreground`, `focus-visible:ring-3 ring-ring/50`, and disabled parity."*
3. *"Build a retro CTA button with normalized heading-control typography (`font-heading uppercase leading-none tracking-[0.12em]`), R0 corners, and responsive height from `h-10` to `h-12`."*
4. *"Implement a modal shell with L7 scrim (`--color-retro-scrim`), L6 dialog panel, and 150-220ms motion timing while preserving light-mode legibility constraints."*
5. *"Create a responsive split panel that stacks below `md`, using semantic tokens for base layout and retro panel treatment only inside identity modules."*

### Iteration Guide
When refining existing screens generated with this design system:
1. **Audit layer ownership.** Classify each component as Token System or Retro Layer before styling.
2. **Audit color semantics.** Replace retro hardcoded literals with approved retro tokens.
3. **Audit radius precedence.** Enforce R0-R4 hierarchy based on component context.
4. **Audit heading consistency.** Ensure retro controls use normalized `font-heading` contracts.
5. **Audit depth policy.** Map elevated elements to defined elevation levels and remove ad-hoc shadow values.
6. **Audit interaction states.** Confirm complete default/hover/focus-visible/disabled/invalid coverage.
7. **Audit responsiveness.** Validate behavior at `<640`, `sm`, `md`, and desktop breakpoints.
