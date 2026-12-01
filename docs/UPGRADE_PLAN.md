# AMER-KARIM upgrade plan

Status: DRAFT for review by Amer and ChatGPT. Docs only. No code, deploy, merge or database change is made by this file.
Author: INSTECK. Date: 2026-12-01. Branch: `ai/insteck/amer-karim-plan`.
Approved direction (Amer, 2026-12-01 11:56): AMER-KARIM is the gateway of the ecosystem; centralized backend with each site staying independent; upgrade existing projects one by one.

## 1. Actual current architecture (from the source in `amer-karim-source.zip`, not from the deployed page)

What is in the repo root: `README.md`, `index.html` (single-file build served by GitHub Pages), `amer-karim-source.zip` (57 files).

What is in the zip, verified:
- `apps/web`: React 18 + TypeScript + Vite 5, react-router (HashRouter in `main.tsx`), three.js through react-three-fiber, framer-motion, zod. About 2,900 lines in `src` and `docs`. Pages: home, engineering (with a calculator), AI lab, projects, 3D experiences, library, contact. EN and AR with RTL.
- Content is hard-coded in `src/content/*.ts`. `projects.ts` lists 7 projects. The ecosystem has 79 public-and-private project repos and 58 Vercel projects, so the site shows a small hand-picked sample.
- `src/services/api.ts` is a typed fetch wrapper. When `VITE_API_BASE_URL` is empty it returns `{state: 'offline'}`. Only two calls exist: `GET /api/health` and `POST /api/messages` (contact form). Library favourites and theme/locale use `localStorage`.
- `apps/api` and `packages/shared` are listed as npm workspaces in the root `package.json` but are EMPTY directories in the zip. There is no API code. The Fastify/Prisma/PostgreSQL backend exists only as documents (`docs/04-database-schema.md`, `docs/05-api.md`, `docs/07-security.md`).
- Docs and code disagree in places: `docs/01-architecture.md` describes path-based routing (`/en/engineering`) with a `404.html` copy; the code uses HashRouter. `docs/08-roadmap.md` marks Phase 4 (backend) as not started, which matches.
- CI (`.github/workflows/ci.yml`): `npm ci`, typecheck, test, build. There are zero test files; `vitest run --passWithNoTests` passes with nothing.
- No link to the 58 Vercel projects or to `amer-ecosystem-core` exists anywhere in the code.

Local verification (clean copy, 2026-12-01): `npm ci` ok, `npm run typecheck` pass, `npm run test` pass with "No test files found", `npm run build` pass. Largest chunk is three.js at about 975 KB (269 KB gzip), above Vite's 500 KB warning limit.

The central Supabase project (`amer-ecosystem-core`, ref njygwyhwpinaehijrbtp) was described by Amer's protocol (82 repo rows, 58 Vercel rows, 84 application rows, 140 integration rows). INSTECK has no access and has not verified any of it. That a Supabase integration exists proves nothing about whether it is safely connected. This plan treats it as unverified until ChatGPT or Amer shows its tables and RLS policies.

## 2. What stays independent

Each of the 79 repos is a self-contained static page or lab with its own repo and, for 24 of them, a Git-connected Vercel project (see `AI_COLLABORATION.md`). They stay that way:
- No shared runtime dependency and no shared build step. A site must still work if the central backend is down.
- Each site keeps its own design, name and credit lines (several credit CodeWithAyansh's idea).
- A site only calls the central backend if its function needs it (for example saved quiz scores, progress). Most pages (cursor effects, loaders, ciphers) need nothing.
- `chem-quiz-lab` already has its own Supabase project. Moving it to the central one is optional and only after its RLS is reviewed.

## 3. Central backend responsibilities (proposed)

Smallest useful set, in this order:
1. Project registry: one table of projects (name, GitHub repo, Vercel project, production URL, category, status, confidence, last checked). Source of truth is verified data from `AI_COLLABORATION.md`, not the unverified index.
2. Read-only public API for the registry so AMER-KARIM can list all projects with live status instead of 7 hard-coded ones.
3. Contact messages (`POST /api/messages`), with spam guards, as designed in `docs/05-api.md`.
4. Health/capabilities (`GET /api/health`) so the UI only claims what is connected.
5. Later, per-site features only when a site asks for it: quiz scores, progress saving, comments. Each as its own table and policy set.
Not in scope for the first phases: AI proxy, library uploads, admin UI, user accounts.

Where it runs is an open decision. Two options: (a) Supabase only (Postgres + PostgREST/RLS + Edge Functions), already created; (b) the Fastify + Prisma API from the docs on a Node host. Option (a) is less to build and uses what exists, but depends on a project nobody has re-verified. Option (b) matches the written docs but needs a host and a database. Recommendation: (a), after the Supabase review passes; the web app talks to it only through `src/services/*`.

## 4. Auth and permissions design (only where needed)

- Public visitors: read-only access to the registry and health. No login.
- Contact form: anonymous insert only, into a table nobody can read from the browser, with rate limits and honeypot.
- Owner (Amer): the only privileged user. Edits registry rows through the Supabase dashboard at first. An admin UI and login are Phase D, not before.
- Keys: only the publishable (anon) key may appear in browser code. The service role key never appears in the repo, the browser bundle, chat or CI logs. It lives only in server-side environment variables (Vercel or Supabase secrets) and INSTECK does not hold it.
- RLS: enabled on every table; default deny; each policy named and listed in a reviewed SQL file before it is applied. Policy and schema changes need Amer's explicit approval and a rollback script. Views exposed to the browser should be read-only views, not base tables.
- Two-factor authentication on GitHub and Vercel is currently off (checked 2026-12-01). Turn it on before any Production wiring. Needs Amer's phone.

## 5. Test plan

Nothing exists today, so the first job is a base.
- Unit (Vitest): `services/api.ts` result states (ok, offline, error), `config`, locale dictionary has the same keys in EN and AR, calculator math, registry data validator (zod schema for a project row).
- Component (Vitest + Testing Library, to add): pages render in offline state; contact form validation; language switch sets `dir`.
- Build gates in CI: `typecheck`, `test` (fail when zero tests), `build`, bundle size budget (warn above 1 MB total JS, split three.js into a lazy chunk).
- Link check: every `liveUrl` and `repoUrl` in the registry returns 200 (script, run on a schedule, read-only).
- Backend tests (when it exists): RLS tests as SQL asserting anon can do only the listed operations; contact insert rate limit; no secret strings in the built bundle (grep for `service_role`, `sk-`, `AIza`).
- Manual: mobile width, RTL view, no-WebGL fallback, keyboard navigation. Lighthouse run on the Vercel Preview URL.
Every phase lists its tests and result in the change log of `AI_COLLABORATION.md`.

## 6. Migration and rollback risks

| Risk | Impact | Mitigation and rollback |
| --- | --- | --- |
| Source zip is the only copy of the app source; the live site is a built single file | Edits to a zip are not reviewable | Phase A moves the unzipped source into the repo on a branch (adds files only, keeps the zip). Rollback: close the branch. |
| `apps/api` and `packages/shared` are empty | Workspaces point at nothing | Keep the empty folders out of workspaces until they have code. Verify `npm ci` still passes. |
| Docs and code drift (router type) | Deep links and 404 behaviour surprise | Decide HashRouter vs path routing explicitly. HashRouter works on Pages without a 404 trick, so keep it and fix the docs. |
| Unverified Supabase project | Data exposure or breakage | Review first. Read only. No writes from the site until policies are listed and approved. |
| Publishable key in public repos | Abuse of public tables | RLS plus rate limits; nothing sensitive in tables the key can read. |
| GitHub Pages and Vercel both serve the site | Two URLs, double content | Pick one canonical URL; use Vercel Preview for tests. No Production deploy without Amer. |
| Large three.js chunk | Slow on phones | Lazy-load 3D routes; keep the no-WebGL fallback. |
| Changing many repos at once | Hard to undo | One project at a time, one branch each, no merges without approval. |

General rollback: every change is a branch and draft PR; nothing is merged or deployed without Amer. Production rollback is redeploying the previous commit; database changes ship with a down script and a backup first.

## 7. Phases and dependencies

| Phase | Work | Depends on | Output and test | Approval needed |
| --- | --- | --- | --- | --- |
| A. Baseline | Unzip source into the repo on a branch; keep the zip; make CI fail on zero tests; add first unit tests; fix doc drift | none | CI green on the PR; test count above 0 | Amer approves the PR |
| B. Registry data | Build a verified registry JSON from `AI_COLLABORATION.md` (79 repos, 58 Vercel, confirmed links only) and a zod validator | A | Validator passes; link check script reports dead links | Amer approves |
| C. Gateway UI | Projects page reads the registry (static JSON first, API later); filters by category and status; shows only confirmed links as "confirmed" | B | Component tests; mobile and RTL checks; Vercel Preview | Preview URL review by Amer; no Production deploy |
| D. Central backend | Review `amer-ecosystem-core` (tables, RLS, keys); then read-only registry view and contact insert with limits | Supabase review (ChatGPT/Amer); A | RLS SQL tests pass; bundle grep finds no secrets | Amer approves any schema or policy change |
| E. Live status | Scheduled link and deployment check writes status to the registry | B, D | Status updates visible; failures logged | Amer approves the scheduler |
| F. Per-site upgrades | One site at a time (start with `chem-quiz-lab` RLS fix, then a lab with real saved progress) using the same pattern | D, review of each repo | Each site: test, result, rollback in its PR | Amer approves each |

Phases A, B and the Supabase review can run in parallel (different files). Phase C waits for B. Phase D waits for the review.

## 8. File reservations for this plan

| Agent | Files | Phase |
| --- | --- | --- |
| INSTECK | `docs/UPGRADE_PLAN.md`; later (Phase A) new files under `apps/web/` on `ai/insteck/*` branches | A, B, C |
| ChatGPT | Supabase review notes in `docs/review-chatgpt-supabase.md`; classification review in `docs/review-chatgpt-classification.md` | D |
| Both | `AI_COLLABORATION.md` is edited only by INSTECK; ChatGPT posts findings in its own review files | all |

## 9. What this plan does not claim
- No code was changed. Nothing was tested beyond the local build above.
- The central Supabase contents, policies and counts are unverified.
- The classification of the 79 repos is a draft built from README and root `index.html` only.
