# API

Base path `/api`. JSON in, JSON out. Errors always carry `{ error: { code, message, requestId } }`
with a stable machine code, so the UI can translate messages instead of showing server prose.

## Auth

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| POST | `/api/auth/login` | public, rate limited | Email + password → session cookie |
| POST | `/api/auth/logout` | session | Revoke session |
| GET | `/api/auth/me` | session | Current user, role, feature flags |
| POST | `/api/auth/password` | session | Change own password (requires current) |

Sessions are opaque tokens in `HttpOnly`, `Secure`, `SameSite=Lax` cookies, rotated on
login, hashed at rest, revoked on logout and on password change.

## Public reads

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/api/projects` | `?category=&status=&q=&page=&pageSize=` |
| GET | `/api/projects/:slug` | Full detail with tech, images |
| GET | `/api/engineering/topics` | `?level=&q=` |
| GET | `/api/engineering/topics/:slug` | Topic with concepts and resources |
| GET | `/api/library` | `?kind=&tag=&q=&page=` |
| GET | `/api/library/:slug` | Item detail |
| GET | `/api/prompts` | Public prompt library, `?tag=&q=` |
| GET | `/api/experiments` | Published experiments |
| GET | `/api/health` | `{ status, db, mail, ai }` — honest capability probe |

## Writes (public, guarded)

| Method | Path | Guards |
| --- | --- | --- |
| POST | `/api/messages` | Zod validation, honeypot, 60s minimum fill time, 5/hour per IP, 20/day per email |

`POST /api/messages` returns `201 { id, notified: boolean }`. `notified` is false when the
mail service is not configured; the UI says so instead of claiming an email went out.

## AI (session required, feature-flagged)

| Method | Path | Notes |
| --- | --- | --- |
| POST | `/api/ai/chat` | Server-side provider call; 20 requests/hour per user; streams when supported |
| GET | `/api/ai/conversations` | Own conversations only |
| GET | `/api/ai/conversations/:id` | Own conversation with messages |
| DELETE | `/api/ai/conversations/:id` | Own conversation |

Without `AI_PROVIDER_API_KEY` these endpoints answer `503 ai_not_configured`, and the UI
shows the prompt library instead of a fake chat.

## Admin (RBAC enforced server-side)

| Method | Path | Role |
| --- | --- | --- |
| GET | `/api/admin/overview` | VIEWER+ |
| GET/POST/PATCH/DELETE | `/api/admin/projects[/:id]` | EDITOR+ |
| GET/POST/PATCH/DELETE | `/api/admin/engineering/topics[/:id]` | EDITOR+ |
| GET/POST/PATCH/DELETE | `/api/admin/library[/:id]` | EDITOR+ |
| GET/PATCH | `/api/admin/messages[/:id]` | EDITOR+ |
| GET | `/api/admin/audit` | OWNER |
| GET/PATCH | `/api/admin/users[/:id]` | OWNER |
| GET/PATCH | `/api/admin/settings` | OWNER |

Roles: `OWNER` (everything, including users and settings), `EDITOR` (content and messages),
`VIEWER` (read-only admin). Hiding a button is never the control; every route re-checks the
role from the session on the server.

## Conventions

- Pagination: `page` (1-based), `pageSize` (default 12, max 50); response `{ items, page, pageSize, total }`.
- Filtering is additive; unknown query keys are rejected with `400 validation_error`.
- Timestamps are ISO 8601 UTC; the client formats in the user's locale.
- Every response carries `X-Request-Id`; the same id appears in logs and in error bodies.
