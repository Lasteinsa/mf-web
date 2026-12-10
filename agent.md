# mf-web Engineering & Agent Rules

## 1. Toolchain & Runtime Standards
- **Package Manager (`bun` Only)**:
  - Use `bun` exclusively (`bun install`, `bun add`, `bun remove`, `bun run dev`, `bun run lint`, `bun run build`, `bun run deploy`).
  - Never generate `package-lock.json` or `yarn.lock`.
- **Zero-Warning Oxlint & Strict TypeScript**:
  - `bun run lint` and `bun run build` (`tsc -b && vite build`) must pass with `0` errors and `0` warnings.
  - Maintain Fast Refresh separation (`react/only-export-components`): keep non-component exports in `.ts` files rather than mixing them into `.tsx` components.
  - Never introduce untyped `any`.

---

## 2. `public/data` Immutability Boundary
- Files inside `public/data/` (`all_supporters.json`, `contributors.json`, `last_30_days.json`, `usb_dac_status.json`, `whats_new.json`, `whats_new_old.json`) are live static endpoints served on `mellifluous.lasteinsa.my.id/data/*.json` and consumed externally.
- Never alter, rename, or reformat `public/data/*` during web UI or refactor tasks unless explicitly instructed.
- All runtime reads from `public/data/*.json` must flow exclusively through `src/repositories/public-data.ts`.

---

## 3. File Naming, Imports & Data Separation
- **Strict `kebab-case`** across all files and directories under `src/`.
- **Root alias `@/*`** (`src/*`) for all internal imports; avoid deep `../../` traversals outside `src/repositories/public-data.ts`.
- **Strict Data vs. UI Separation**:
  - `src/data/`: Pure serializable manifests (`site.ts`, `navigation.ts`, `home.ts`, `guides.ts`, `pages.ts`) with zero JSX and zero React runtime imports.
  - `src/constants/`: Technical tokens only (`icons.ts`, `motion.ts`).
  - `src/pages/*` & `src/features/*`: Composition and presentation only, reading copy via `react-i18next` (`en.json` / `id.json`) and structured manifests from `@/data/*`.
- **Data-Driven Guides**: All documentation chapters live declaratively in `src/data/guides.ts` and render through `src/features/guide/guide-article.tsx` + `/guide/:slug`. Never duplicate hand-coded per-chapter page files.

---

## 4. Design System & Motion Discipline (Aligned with `lasteinsa`)
- **Crisp Cool Light Theme**:
  - Semantic tokens live directly in `@theme` and `:root` inside `src/index.css` using the Crisp Cool Light palette, Electric Cobalt accent, and flat bordered surfaces (no card drop shadows).
  - Never hardcode raw Tailwind palette colors (`slate-*`, `blue-*`, `emerald-*`, `orange-*`) in UI components or pages; compose from canonical primitives in `src/components/ui/`.
  - **No AI UI/Copy Templating**: Never ship em-dashes, decorative slash kickers (`00 // ...`, `GUIDE // ...`), invented serial codes (`MOD.01`, `DOC.01`, `IDX.01`, `CLAUSE.01`), faux-terminal chrome (`BOOT`, `MOUNT //`, `FETCH //`), oversized decorative background route numbers, or cliché marketing copy. Use plain, direct labels.
- **Offline Fonts & Icons**:
  - Self-hosted `@fontsource-variable/oswald` and `@fontsource-variable/outfit` (no external Google Fonts fetches).
  - Build-time offline Solar `bold-duotone` icons via `@iconify/tailwind4` + `@iconify-json/solar`, registered exclusively in `src/constants/icons.ts` and rendered via `<Icon name="..." />`.
- **Async `LazyMotion` & Transitions**:
  - Use `m.*` from `motion/react` under `<LazyMotion features={...} strict>` (`domAnimation` loaded asynchronously via `src/lib/motion-features.ts`). Never import eager `motion` or `framer-motion`.
  - Cold boot hands off from `#boot-shell` in `index.html` to a non-blocking dissolving `<BootScreen />`; route transitions use `<AnimatePresence mode="wait" initial={false}>` with post-exit scroll reset, `<RouteFallback />` (`120ms` CSS anti-flicker), and `<RouteErrorBoundary />`.
  - Parallax (`src/lib/parallax-input.ts`, `src/hooks/use-pointer-parallax.ts`, `src/components/parallax-layer.tsx`) drives `MotionValue` compositor transforms (`0` React re-renders/frame) using passive pointer, touch/scroll, and calibrated auto-gyro listeners while strictly respecting `useReducedMotion()`. Keep foreground parallax off dense documentation prose and tables.

---

## 5. Code Health Limits
| Metric | Target | Hard Ceiling |
|---|---|---|
| **File Length (LOC)** | 150 – 300 LOC | 450 LOC |
| **Function Length** | 10 – 25 LOC | 40 LOC |
| **Cyclomatic Complexity** | < 8 branches | 12 branches |

---

## 6. Git Hygiene
- Never run `git commit` or `git push` until explicitly instructed by the user.
