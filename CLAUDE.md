@AGENTS.md

# Elephant step monitor — vet PWA

A progressive web app for the veterinarians at the National Elephant Institute (NEI), Lampang, Thailand, to remotely check the **step count** of each elephant in a camp, mostly at night when nobody is watching. A neck collar counts steps and syncs them; this app shows them and flags elephants that need a look.

- **Users:** NEI vets. Mostly iPhone, some iPad, using the app installed to the Home Screen (iOS Safari standalone mode, iOS 16.4+).
- **Scope:** step count only. Temperature, heart rate and SpO₂ are out of scope until step tracking is complete and proven useful. Do not add UI for them.
- **Backend:** there is no real collar data yet. The app serves deterministic **dummy data** from its own route handlers. Build every screen against the API contract in `docs/spec.md` so real data can replace the generator later without UI changes.

## Read before building

- `docs/spec.md` — screens, behaviour, alert rules, data model and API contract. **The source of truth.**
- `docs/reference/figma/*.png` — the wireframe frames (iPhone 390×844, iPad 1180×820) and the component sheet. Match the layout, spacing and hierarchy.
- `docs/reference/lofi-prototype.html` — a working single-file prototype of the whole app. Use it as the reference for behaviour, the rules engine (`metrics()`), the mock data generator (`buildHerd()`), chart drawing and edge cases. Port logic from it; don't copy its string-built HTML.
- `docs/reference/prototype-screens/*.png` — the prototype's states that the wireframe doesn't show (week/month charts, offline, no movement, new collar, sheets).
- `node_modules/next/dist/docs/01-app/02-guides/progressive-web-apps.md` — the Next.js 16 PWA guide (manifest, service worker, web push).

## Stack and layout

- Next.js 16 App Router, React 19, TypeScript (strict), Tailwind CSS v4. Node 24 in CI.
- Design tokens: the 13 Figma color variables, as CSS custom properties exposed through Tailwind `@theme` in `src/app/globals.css`. Use the tokens, never raw hex values in components.
- Font: the system font stack (`-apple-system, BlinkMacSystemFont, "SF Pro Text", Inter, system-ui, sans-serif`). The wireframe uses Inter only because Figma has no SF Pro.
- Charts: hand-written SVG components, as in the prototype. No chart library.
- Suggested structure (create it as you need it):
  - `src/app/` — routes and API route handlers (`src/app/api/...`)
  - `src/lib/domain/` — types, metrics and the alert rules engine. Pure functions, no React, no I/O. Fully unit-tested.
  - `src/lib/mock/` — the seeded dummy-data generator
  - `src/lib/store/` — persistence behind an interface (dummy now, a database later)
  - `src/components/` — UI components, named after the Figma components (ElephantRow, StatusPill, TabBar, AlertRow, SettingsRow, StatTile, FilterChips, Button)
- Time: step data is bucketed by **clock hour in camp time, Asia/Bangkok (UTC+7)**. Store and send timestamps as ISO 8601 UTC; convert only for bucketing and display. Never rely on the server's or the browser's local time zone.

## Commands

```bash
npm ci               # install
npm run dev          # dev server on :3000
npm run lint         # ESLint
npm run typecheck    # next typegen + tsc --noEmit
npm test             # unit tests (Vitest, once added)
npm run build        # production build
```

## Rules for every change

- One issue → one branch → one PR. Keep PRs small enough to review on a phone.
- Before you finish: `npm run lint`, `npm run typecheck`, `npm test` (if tests exist) and `npm run build` must all pass. Fix failures; don't disable rules or skip tests to get green.
- Domain logic (`src/lib/domain`) needs unit tests for every rule and edge case you touch: offline collar, new collar with < 7 days of data, no movement, night hours, midnight rollover.
- iOS first: tap targets ≥ 44 px, respect `env(safe-area-inset-*)`, no hover-only interactions, no layout that needs a mouse. Test layouts at 390 px wide and at the iPad split width (≥ 768 px shows the sidebar + detail pane).
- Every screen needs loading, empty and error states, and must still show the last data when the network is down.
- Don't add a runtime dependency without saying why in the PR description. Prefer the platform and what's already installed.
- Never commit secrets or `.env` files. Never edit `.github/workflows/` unless the issue asks for it.
- Placeholder data stays obviously placeholder ("Elephant 03", "Camp name", "Tag #003"). Don't invent real elephant names, NEI staff or camp names.
- In the PR description: what changed, how to check it on the preview (which screen, which state, what to tap), and anything left open.
- If the issue is ambiguous or conflicts with `docs/spec.md`, say so in your comment and pick the option closest to the spec rather than guessing silently.

## Current state of the repo

The placeholder website is gone. What exists now:

- `src/lib/domain/` — types, camp-time helpers, `evaluateElephant` rules engine (tested)
- `src/lib/mock/` — seeded dummy-data generator (`generateDummyData`, `CAMP_ID`, `SECOND_CAMP_ID`)
- `src/lib/api/` — shared response/settings types, `now` resolution, settings validation and the pure response builders (tested)
- `src/lib/store/` — `Store` interface with a cookie implementation (settings, read state)
- `src/lib/data/` — `getCampData` etc.; the only module that knows the data is dummy
- `src/app/api/` — thin route handlers for the endpoints in `docs/spec.md` §6
- `src/components/` — `Button`, `StatusPill`, `TabBar`, `ElephantList`, `SplitLayout`
- `src/app/` — page stubs: `/`, `/elephants/[id]`, `/alerts`, `/settings`, `/install`

Not built yet: the real screens, the service worker and manifest, web push.
