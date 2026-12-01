# External services and integrations

Every integration below is optional. When one is missing, the interface says what is not
connected instead of pretending.

| Service | Purpose | Variables | Without it |
| --- | --- | --- | --- |
| PostgreSQL | All content, users, messages | `DATABASE_URL` | API returns `503 database_unavailable`; web shows offline states |
| AI provider (OpenAI-compatible) | AI Lab chat and experiments | `AI_PROVIDER_URL`, `AI_PROVIDER_API_KEY`, `AI_MODEL` | Chat shows "not connected"; prompt library and tools stay usable |
| SMTP / mail API | Notify the owner of new contact messages | `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASSWORD`, `MAIL_FROM`, `CONTACT_TO` | Message still stored; response says `notified: false` |
| GitHub | Project repo links | none (public URLs stored in content) | Links simply absent for projects without a repo |
| Object storage (optional) | Library file hosting | `STORAGE_DRIVER`, `S3_*` or local `UPLOAD_DIR` | Uploads disabled, external links still work |

## Rules

- Keys are read only on the server, only from `process.env`, validated at boot.
- `GET /api/health` reports each capability honestly: `{ db: 'ok'|'down', mail:
  'configured'|'missing', ai: 'configured'|'missing' }`. The web app reads it to label the
  UI, so no screen has to guess.
- Nothing is described as connected in the interface until that probe says so.

## Contact address

The owner's contact address is not written into the repository. It is supplied as
`CONTACT_TO` (and optionally `MAIL_FROM`) in the environment of the API host, and in
`.env.example` it appears as a placeholder only. The public site shows the address it
receives from `GET /api/settings/public`, so changing it later is a config change, not a
code change.
