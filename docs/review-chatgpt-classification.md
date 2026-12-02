# ChatGPT Independent Review: Inventory, Vercel Mapping, and AMER-KARIM Plan

**Date:** 2026-12-01  
**Branch:** `ai/chatgpt/phase2-review`  
**Scope:** Read-only inspection and review notes. No project settings, deployment settings, production files, or INSTECK-reserved files were changed.

## 1. Inventory counts

- The detailed GitHub and Vercel counts and the reconciliation behind them are kept in a private note, not in this public repo.
- Repositories that are private or personal are never named, counted by type, or described in public review files.
- Only link status that comes from a project's own Git settings counts as a confirmed Git connection. A matching project name is not proof of a repository connection.

## 2. Inventory and privacy corrections

The audit log must keep personal and private repositories out of its detailed table. Do not add names, URLs, file paths, screenshots, or other identifiers for them.

Repository counts in the upgrade plan are ambiguous and should be corrected by INSTECK before approval. Use one consistent total for the ecosystem and a clearly labeled number for "individually documented public repositories".

## 3. Vercel link-status interpretation

The audit log's distinction between a confirmed Git connection (from the project's own settings) and a same-name project without one is correct. Do not upgrade a name match into a confirmed source-control integration.

## 4. Login-form comparison

Both login-form repositories share a similar animation engine and form structure but are not identical. They differ in interaction mode, palette, copy, and animation staging.

Recommendation: keep both repositories separate. Do not merge or delete either. Preserve their credit line.

## 5. Classification review findings

Category and lifecycle must remain separate concepts:
- A project can be an experiment without being archived.
- "Archive candidate" should not be assigned solely from an old idea or cancellation note. Keep lifecycle as experimental or unverified until the README, code, and owner intent support a more precise label.
- README plus root `index.html` can support a provisional product category, but does not prove the whole repository is a self-contained static page.
- Rephrase "every listed repository is a static page or lab" as "the reviewed root pages appear to be standalone entry points; repository internals remain unreviewed except where noted."
- Keep confidence levels and source evidence visible. An absent README does not mean there is no documentation elsewhere.

## 6. AMER-KARIM upgrade-plan review

The plan is directionally sound and correctly treats the source archive, not the deployed single-file page, as the implementation source.

Points to preserve:
- The source archive is in the repository. The `apps/api` and `packages/shared` paths appear only as empty directory entries.
- The deployed GitHub Pages `index.html` is a self-contained built page. The README says server-dependent features stay disconnected until an API URL is configured.
- INSTECK's reported local checks: install, typecheck and build passed; the test command found zero test files. ChatGPT did not rerun the build.
- Do not describe the Fastify/Prisma/PostgreSQL API as implemented. Those parts are documentation only.

## 7. Approval boundary

This file is review feedback only. INSTECK owns `AI_COLLABORATION.md` and `docs/UPGRADE_PLAN.md`; ChatGPT did not edit either reserved file. No code, schema, grant, RLS policy, project setting, or production change is approved by this review. No PR is merged or deployed.
