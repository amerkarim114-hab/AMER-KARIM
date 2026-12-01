# Deployment

## Web (GitHub Pages, static)

```
cd apps/web
npm ci
VITE_BASE_PATH=/<repo-name>/ npm run build     # emits dist/
```

Publish `dist/` to the `gh-pages` branch (or the repo's Pages source). `dist/404.html` is a
copy of `index.html` so client-side routes deep-link correctly on a static host.

Environment for the build: `VITE_API_BASE_URL` (empty today, which makes every
server-backed section show its offline state honestly), `VITE_SITE_URL`.

## API (any Node 20+ host: Render, Fly, Railway, Vercel functions)

```
cd apps/api
npm ci
npm run prisma:deploy      # applies migrations
npm run build
npm start                  # listens on $PORT
```

Required env: `DATABASE_URL`, `SESSION_SECRET`, `WEB_ORIGIN` (CORS allow-list),
`CONTACT_TO`. Optional: `AI_PROVIDER_*`, `MAIL_*`.

Health check: `GET /api/health` must return `{ status: "ok", db: "ok" }` before the web app
is pointed at it.

## Database

Managed PostgreSQL (Neon, Supabase, Render). Migrations are forward-only, run by CI on
deploy. Backups: daily automated snapshot plus a weekly logical dump retained 4 weeks.

## CI

`.github/workflows/ci.yml` runs on push and pull request: install, type-check, lint, unit
tests, and a production build of the web app. The API job spins a PostgreSQL service
container, runs migrations and the integration tests.

## Rollback

- Web: redeploy the previous `dist/` commit; Pages keeps history.
- API: previous build artifact stays available on the host; migrations are additive, so a
  rollback of code does not require a rollback of schema.
