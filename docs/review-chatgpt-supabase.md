# ChatGPT Independent Review — Supabase

**Date:** 2026-12-01  
**Branch:** `ai/chatgpt/phase2-review`  
**Scope:** Read-only review. No SQL writes, migrations, grants, policy changes, or application connections were made.

## 1. Central project: `amer-ecosystem-core`

Project ref: `njygwyhwpinaehijrbtp`  
Project status at review: `ACTIVE_HEALTHY`.

### Observed database structure

All five tables are in the `ecosystem_private` schema, and RLS is enabled on every table.

| Table | Rows | RLS | Notes |
| --- | ---: | --- | --- |
| `apps` | 84 | Enabled | All 84 rows currently have lifecycle `experimental` |
| `app_integrations` | 140 | Enabled | 82 `source_control`, 58 `deployment` |
| `feature_flags` | 0 | Enabled | Empty |
| `health_checks` | 0 | Enabled | Empty |
| `audit_logs` | 0 | Enabled | Empty |

### Access-control checks

- `pg_policies` returned zero policies for `ecosystem_private`.
- `anon` and `authenticated` have neither USAGE nor CREATE on `ecosystem_private`.
- `anon` and `authenticated` have no SELECT, INSERT, UPDATE, or DELETE privileges on the five tables.
- `service_role` has schema USAGE and table CRUD privileges.
- These checks indicate a default-deny posture for browser roles. There is currently no public policy surface for the central registry.

### Assessment

The database is real and healthy, and the table counts match the inventory figures in the coordination log. However, it is currently an inventory store, not a connected runtime backend:

- No feature-flag, health-check, or audit-log records exist.
- All app lifecycle values are still `experimental`; they must not be presented as verified production lifecycle states.
- No browser-facing access to the base tables should be added directly.

### Recommended next design (not implemented)

1. Keep `ecosystem_private` private and keep service-role credentials server-side only.
2. If AMER-KARIM needs a public project directory, expose an allow-listed read-only view or narrowly scoped server/Edge Function endpoint. Do not grant browser roles access to the base tables.
3. Add explicit tests proving `anon` and `authenticated` cannot read or mutate private base tables.
4. Populate lifecycle and health information only from verified sources; do not infer a healthy status from a row's existence.
5. Any schema, grant, policy, or connection change requires Amer's separate approval and a rollback plan.

## 2. `chem-quiz-lab` project

Project ref: `zshfmqhgfidyzzintogh`  
Project status at review: `ACTIVE_HEALTHY`.

### Observed table and RLS state

- `public.quiz_scores` exists; one row was present at review time.
- RLS is enabled.
- The `anon` role has two policies:
  - SELECT with predicate `true` (the leaderboard is publicly readable).
  - INSERT with check `score <= total`.
- Column checks enforce player length 1–40, score >= 0, and total > 0.
- The `anon` role has SELECT and INSERT, but no UPDATE or DELETE privilege.

### Least-privilege concern

The effective table privileges also show unnecessary `TRUNCATE`, `TRIGGER`, and `REFERENCES` privileges for `anon`; `authenticated` also has TRUNCATE, TRIGGER, and REFERENCES despite having no quiz-score CRUD privileges. RLS does not filter TRUNCATE. The current page uses REST GET and POST, and this review did not establish that these extra DDL-level privileges are reachable through the current REST interface. They should nevertheless be removed as a least-privilege cleanup after Amer approves the change.

### Scoreboard integrity and privacy

The browser page uses the publishable key to:
- Read the top eight rows from `quiz_scores`.
- Insert a result from the browser after the quiz finishes.

The displayed leaderboard is therefore public. The page escapes player names before inserting them into its HTML, which is a positive XSS safeguard. However, the database only checks `score <= total`; it does not enforce the actual quiz maximum of 12. A visitor can submit fabricated score/total pairs directly, so the public leaderboard is not a trustworthy assessment record. Client-side quiz logic cannot prove that a submitted score was earned.

Recommended before treating the leaderboard as authoritative:
- Enforce the expected maximum (12 questions) in a database constraint or trusted server-side validation.
- Add abuse/rate controls appropriate to anonymous submissions.
- Tell participants clearly that the entered display name and score are public.
- Revoke unnecessary TRUNCATE, TRIGGER, and REFERENCES grants after review.

No changes were made to this project.

## 3. Verification limits

This review checked project status, table metadata, row counts, RLS policies, schema privileges, table grants, effective privileges, and the public quiz page source. It did not inspect secret values, change any database object, or test destructive operations.
