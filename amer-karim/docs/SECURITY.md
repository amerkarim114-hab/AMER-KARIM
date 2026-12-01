# Security rules

- No keys, tokens, passwords or Supabase service-role keys in the repo, in the web bundle, or in the APK. The Android signing keystore stays outside git.
- The browser never talks to private database tables. It reads a small allow-listed, read-only endpoint (see `supabase/functions/projects-api`).
- Nothing in `supabase/migrations_proposed` is applied. Any database, RLS, grant or production change needs the owner's separate approval and a rollback plan.
- Public docs must not contain infrastructure details (project ids, grants, row counts) or descriptions of unfixed weaknesses. Keep those in a private note.
- Personal and private repositories are excluded from the dashboard data by the generator. Add to the exclusion list in `apps/web/scripts/build-ecosystem.mjs`.
- Debug APK is for testing only. Sign releases with your own key.
