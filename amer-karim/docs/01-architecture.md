# Architecture

## Shape

```
browser ──▶ apps/web (React SPA, static build)
                │  fetch /api/*
                ▼
          apps/api (Fastify, TypeScript)
                │  Prisma
                ▼
          PostgreSQL
```

Two deployables, one repository, one shared type package. The web app is a static bundle,
so it can be served from any CDN (GitHub Pages today, Vercel or a bucket later). The API is
a normal Node service, so it can move between hosts without touching the frontend.

## Why not Next.js

The brief suggests Next.js. It is a good fit for a server-rendered product, but this
project's hard constraint is the deployment surface: the public site must run on GitHub
Pages, which serves files only. A Next app would have to be statically exported, and then
its route handlers, middleware and server actions would not exist at runtime anyway, which
leaves a repository that looks full-stack but behaves as a static site.

So the split is explicit instead: a static SPA that is honestly static, plus a separate
API that is honestly a server. Each half can be tested and deployed on its own, and the
frontend does not need a rewrite when the API lands on a real host. This is the
"modification with stated reasons" the brief allows.

## Frontend architecture

- **Routing**: `react-router-dom`, one route per section, with locale as a path segment
  (`/en/engineering`, `/ar/engineering`). Deep links work on Pages because the build emits
  a `404.html` copy of the shell.
- **State**: local component state plus a small context for locale and theme. No global
  store until a feature proves it needs one.
- **Data**: every section reads through `src/services/*`, which return typed results and
  never throw into the UI. When the API base URL is unset, services return a typed
  `{ state: 'offline' }` result and the section renders its empty/offline state.
- **i18n**: dictionary modules per locale in `src/locales`, a `LocaleProvider` that sets
  `document.documentElement.lang` and `dir`, and a `t()` helper with typed keys.
- **3D**: `@react-three/fiber` + `drei`, each scene in its own lazily-loaded module with a
  reduced-motion and no-WebGL fallback.

## Backend architecture

Layers, top to bottom:

1. **Routes** (`src/routes/*`): HTTP shape, status codes, no business rules.
2. **Services** (`src/services/*`): the rules, transactions, permission checks.
3. **Repositories** (`src/repositories/*`): Prisma queries only.
4. **Cross-cutting**: `plugins/` for auth, rate limiting, error mapping, request logging,
   security headers.

Validation happens at the edge with Zod schemas shared from `packages/shared`, so the same
rule protects the form and the endpoint.

## Data flow example (contact form)

`ContactForm` → `POST /api/messages` → Zod validation → spam checks (honeypot, timing,
per-IP rate limit) → `messages` row with `status = new` → optional mail notification if
`MAIL_*` env is set → `201 { id }`. If mail is not configured the row is still stored and
the response says the notification was not sent, so the UI can tell the truth.

## Failure and degradation

| Missing thing | Behaviour |
| --- | --- |
| `VITE_API_BASE_URL` unset | Sections render offline states with a short explanation; nothing spins forever |
| AI provider key unset | AI Lab shows the prompt library and tools directory, chat says it is not connected |
| WebGL unavailable | 3D sections show a static diagram plus the scene's description |
| Database down | API returns `503` with a request id; web shows a retry affordance |
