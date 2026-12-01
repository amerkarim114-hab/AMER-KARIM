# ChatGPT Independent Review: Supabase

**Date:** 2026-12-01  
**Branch:** `ai/chatgpt/phase2-review`  
**Scope:** Read-only review. No SQL writes, migrations, grants, policy changes, or application connections were made.

Security-sensitive details from this review (project identifiers, schema and permission findings, row counts, and per-project weaknesses) were removed from this public repository on Amer's instruction. They are kept in a private note outside this repo. This file keeps only the general conclusions.

## 1. Central backend project

- The central Supabase project exists, is healthy, and is used as an inventory store only. It is not yet a connected runtime backend.
- Browser roles have no direct access to its base tables. Keep it that way.
- Service-role credentials stay server-side only and never appear in this repo, in chat, or in browser code.
- Lifecycle values in the inventory are unverified. Do not present them as production states.

### Recommended next design (not implemented)

1. If AMER-KARIM needs a public project directory, expose an allow-listed read-only view or a narrowly scoped server endpoint. Do not give browser roles access to base tables.
2. Add tests proving anonymous and signed-in browser roles cannot read or change private tables.
3. Fill lifecycle and health data only from verified sources.
4. Any schema, grant, policy, or connection change needs Amer's separate approval and a rollback plan.

## 2. Other Supabase-backed projects

Findings for individual small projects are tracked privately until they are fixed. The general rule: public leaderboards and similar forms must validate input in the database or on a server, grant only the privileges they need, and tell users what is shown publicly.

## 3. Verification limits

The review was read-only. It did not inspect secret values, change any database object, or test destructive operations.
