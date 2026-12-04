# Security plan

## Secrets

- Everything sensitive is read from the environment in one place per app:
  `apps/api/src/lib/env.ts` (validated with Zod at boot, process exits on a missing required
  value) and `apps/web/src/services/config.ts` (public values only).
- `.env.example` documents every variable with a placeholder. `.env`, `.env.*.local` are
  git-ignored. No key, token, SMTP password or personal address is committed.
- The contact address and any AI key live only in server env; the web bundle never contains
  them. The frontend posts to `/api/messages`; the server decides where mail goes.

## Authentication

- Argon2id password hashing (`memoryCost 19456`, `timeCost 2`, `parallelism 1`), per-user salt.
- Opaque session tokens (32 random bytes), stored hashed, `HttpOnly; Secure; SameSite=Lax`,
  7-day expiry, rotated on login and password change, revoked on logout.
- Login is rate limited per IP and per email (10 attempts / 15 min, then a lockout window).
- Password rules: 12 characters minimum, checked against a small common-password list.

## Authorization

- Role check happens in the route plugin from the session, not from the request body.
- Object-level checks in services: an editor edits content; only the owner manages users and
  settings; a user reads only their own conversations and progress.
- Every admin mutation writes an `AuditLog` row with actor, action, entity and request id.

## Input

- Zod validation at the edge for body, query and params; unknown keys rejected.
- Prisma parameterises queries; no string-built SQL. Raw SQL, where needed, uses `$queryRaw`
  with bound parameters.
- Output escaping is React's default; the one place raw HTML appears (library previews) is
  sanitised server-side before storage.

## Transport and headers

`helmet`-equivalent headers via Fastify: `Strict-Transport-Security`, `X-Content-Type-Options:
nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`,
`Content-Security-Policy` allowing only self, the font host and the API origin. CORS is an
explicit allow-list of the site origins.

## Abuse control

- Global rate limit 120 requests/min per IP; `POST /api/messages` 5/hour per IP and 20/day
  per email address; `POST /api/ai/chat` 20/hour per user.
- Contact form: honeypot field, minimum fill time, duplicate-body detection, size caps.
- AI endpoints cap prompt length and total tokens per day per user.

## Uploads (library)

- Allowed: `application/pdf`, `image/png`, `image/jpeg`, `image/webp`, `text/plain`,
  `text/markdown`. Maximum 20 MB per file.
- Type checked by content sniffing, not by extension; stored under a generated name; served
  with `Content-Disposition: attachment` for anything that is not an image or PDF.
- Copyright rule: only material the owner has the right to host. The upload form requires an
  explicit confirmation and records it.

## Operations

- Structured logs with request ids; no passwords, tokens or message bodies in logs.
- `npm audit` in CI; dependency updates reviewed before merge.
- Database backups documented in `10-deployment.md`; migrations are forward-only and reviewed.
- Error responses never include stack traces in production.

## What is deliberately not claimed

There is no WAF, no DDoS protection beyond the host's, and no penetration test. Those are
listed in the roadmap as work that requires the deployed environment.
