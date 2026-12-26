# AGENTS.md

## Commands
- Package manager: `pnpm` (`pnpm-lock.yaml` present; `.npmrc` sets `engine-strict=true`).
- Install: `pnpm install`
- Dev server: `pnpm dev` (Vite / SvelteKit)
- Build / preview: `pnpm build` then `pnpm preview`
- Typecheck: `pnpm check` (`svelte-kit sync` + `svelte-check`)
- Lint: `pnpm lint` (runs `eslint .` and `prettier --check .`)
- Format: `pnpm format`
- Tests (all, non-watch): `pnpm test`
- Single test file: `pnpm vitest run src/demo.spec.ts` (server/node project) or `pnpm vitest run src/routes/page.svelte.test.ts` (client/browser project)
- Single test by name: `pnpm vitest run -t "adds 1 + 2"`

## Project facts
- Stack: SvelteKit 2 + Svelte 5 + TypeScript (strict) + Vite 7 + Tailwind CSS v4 (`@tailwindcss/vite`); no `tailwind.config.*`.
- App is a single-page portfolio. Route composition lives in `src/routes/+layout.svelte` and `src/routes/+page.svelte`.
- Reusable UI is under `src/lib/components/` (`header/`, `sections/`, `icons/`); portfolio content/data is in `src/lib/data/` (`work-experience.ts`, `projects.ts`, `languages.ts`); theme store is `src/lib/store/theme.ts`.
- Global styling/tokens are defined in `src/app.css` via Tailwind `@theme`, custom utilities, and `@custom-variant dark (...)`.

## Repo-specific gotchas
- `tsconfig.json` extends `./.svelte-kit/tsconfig.json`; if SvelteKit types are missing/stale, run `pnpm run prepare` (or `pnpm check`).
- Vitest is configured with two projects in `vite.config.ts`: `client` uses browser mode + Playwright/Chromium and includes `src/**/*.svelte.{test,spec}.{js,ts}` (setup: `vitest-setup-client.ts`); `server` uses node and includes `src/**/*.{test,spec}.{js,ts}` but excludes `*.svelte.*` tests.
- Theme is initialized before hydration by an inline script in `src/app.html` (`localStorage` key `theme`, values `dark|light|system`; sets `dark` class and `data-theme`). Keep this behavior aligned with `src/app.css` dark styling and any theme UI/store changes.
- Current content is partly duplicated: `+page.svelte` hardcodes projects/tech/contact content while `src/lib/data/projects.ts` also exists; work experience is rendered by `src/lib/components/sections/work-experiense.component.svelte` from `src/lib/data/work-experience.ts` (note the `experiense` filename typo is part of existing imports).
- `src/lib/components/sections/work-experiense.component.svelte` reverses `workExperience` in place (`workExperience.reverse()`) and renders a fixed role/bullet template for every entry; it does not use each entry's `description`. Avoid introducing order/duplication bugs when changing this section.
