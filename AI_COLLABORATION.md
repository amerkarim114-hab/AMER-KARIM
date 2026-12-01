# AI_COLLABORATION.md

Shared coordination log for AMER ECOSYSTEM. Owner and final approver: Amer Karim.
Agents: INSTECK (writes this log, branch `ai/insteck/*`) and ChatGPT (reviewer).
Last updated: 2026-12-01 (Cairo time, after Phase 2 inspection).

## Rules
- One branch per task: `ai/insteck/<task-id>`. Only the reserving agent edits a reserved file.
- No merge, deploy, deletion, Production change, database or RLS change without Amer's approval.
- No secrets in this repo or in chat. No Supabase service role key is held by INSTECK.
- Nothing is "done" without a test or other evidence listed in the log below.
- Approved decisions (Amer, 2026-12-01 11:56): scope `all_with_archive`; wiring `centralized` backend with each site staying independent; priority `upgrade` existing projects one by one; starting point AMER-KARIM as the gateway.

## Current project status (Phase 2 - Audit and plan, docs only)
- GitHub: 82 repositories under amerkarim114-hab (81 public, 1 private). Count confirmed by INSTECK (API list) and by ChatGPT.
- 2 repositories are personal and excluded from edits. They are counted in the 82 and are neither inspected nor described here.
- 1 repository is private and personal. Its content is not described here.
- Vercel: 58 projects in team `amoura1` (Hobby plan), counted in the dashboard.
- Central Supabase `amer-ecosystem-core` (ref njygwyhwpinaehijrbtp) exists according to Amer's protocol. INSTECK has no access and could not re-verify its tables, row counts (82 / 58 / 84 / 140) or policies. A Supabase integration existing is not proof that anything is safely connected.

## Inspected for real
- Root `index.html` of all public repos except the personal ones (79 files read via the GitHub API on 2026-12-01).
- Root `README.md` of the same repos (a README exists for 58 of them; the rest have none).
- Source inside `amer-karim-source.zip` (57 files): installed, type-checked and built locally on 2026-12-01 (see Test log).
- Vercel: the Git settings page of all 58 projects (read-only).
- GitHub and Vercel account security pages (read-only).

## Not inspected, and why
- The 2 personal repos: excluded by decision. Existence and visibility only.
- The 1 private personal repo: not described in this public file.
- Files other than root `index.html` and `README.md` in the 79 repos (JS/CSS assets, notebooks, folders): not read yet. Classification confidence is capped accordingly.
- Live behaviour of the deployed sites (links, mobile layout, performance): not tested yet.
- Supabase central project and chem-quiz-lab's Supabase project: no dashboard or SQL access.
- Vercel environment variable values (never read) and deployment logs.

## Classification (draft, confidence and source per repo)
Confidence: High = README describes it and matches the page; Medium = page title and code only, or a one-line README; Low = weak evidence. Categories are drafts for ChatGPT to review.

| Repo | Category | Confidence | Source | GitHub-to-Vercel link |
| --- | --- | --- | --- | --- |
| AC-Lab | Educational lab (curriculum) | Medium | index.html only (no README) | name match only: Vercel project `ac-lab` exists (ac-lab-three.vercel.app) but its Git settings show no repository |
| AMER-KARIM | Hub / portfolio / tool | High | README + zip source (inspected) | name match only: Vercel project `amer-karim` exists (amer-karim.vercel.app) but its Git settings show no repository |
| Acid-Lab | Educational lab (curriculum) | Medium | index.html only (no README) | name match only: Vercel project `acid-lab` exists (acid-lab-ten.vercel.app) but its Git settings show no repository |
| Animated-Login-Form | UI experiment (Experimental) | Medium | one-line README + index.html | confirmed: Vercel project `animated-login-form` (animated-login-form-gamma.vercel.app) shown in its Git settings |
| Atom-Orbitals | Educational lab (curriculum) | High | README + index.html | name match only: Vercel project `atom-orbitals` exists (atom-orbitals.vercel.app) but its Git settings show no repository |
| Bezier-Easing-Lab | Math / simulation tool | Medium | one-line README + index.html | confirmed: Vercel project `bezier-easing-lab` (bezier-easing-lab.vercel.app) shown in its Git settings |
| Body-Lab | Educational lab (curriculum) | Medium | index.html only (no README) | name match only: Vercel project `body-lab` exists (body-lab-ten.vercel.app) but its Git settings show no repository |
| Chladni-Plate | Math / simulation tool | High | README + index.html | name match only: Vercel project `chladni-plate` exists (chladni-plate-xi.vercel.app) but its Git settings show no repository |
| Circuit-Lab | Educational lab (curriculum) | Medium | index.html only (no README) | name match only: Vercel project `circuit-lab` exists (circuit-lab-rosy.vercel.app) but its Git settings show no repository |
| Clock-3D | UI experiment (Experimental) | High | README + index.html | name match only: Vercel project `clock-3d` exists (clock-3d-nine.vercel.app) but its Git settings show no repository |
| Cloth-Simulation | Math / simulation tool | High | README + index.html | name match only: Vercel project `cloth-simulation` exists (cloth-simulation-blond.vercel.app) but its Git settings show no repository |
| Codewithayansh-Rebuilds | Template / rebuild (Static) | High | README + index.html | confirmed: Vercel project `codewithayansh-rebuilds` (eng-amer-karim.vercel.app) shown in its Git settings |
| DNA-Helix | Educational lab (curriculum) | High | README + index.html | name match only: Vercel project `dna-helix` exists (dna-helix-six.vercel.app) but its Git settings show no repository |
| Days-Together-Counter | Personal / anniversary page | High | README + index.html | no Vercel project found |
| DevDeck | Hub / portfolio / tool | High | README + index.html | confirmed: Vercel project `devdeck-amer` (devdeck-amer.vercel.app) shown in its Git settings |
| Double-Pendulum | Math / simulation tool | High | README + index.html | name match only: Vercel project `double-pendulum` exists (double-pendulum-alpha.vercel.app) but its Git settings show no repository |
| Effects-3D-Studio | UI experiment (Experimental) | Medium | one-line README + index.html | confirmed: Vercel project `effects-3d-studio` (effects-3d-studio.vercel.app) shown in its Git settings |
| Electrochemistry-Lab | Educational lab (curriculum) | Medium | index.html only (no README) | name match only: Vercel project `electrochemistry-lab` exists (electrochemistry-lab.vercel.app) but its Git settings show no repository |
| Electronics-Lab | Educational lab (curriculum) | Medium | index.html only (no README) | name match only: Vercel project `electronics-lab` exists (electronics-lab-ten.vercel.app) but its Git settings show no repository |
| Endless-Labs | UI experiment (Experimental) | High | README + index.html | no Vercel project found |
| Equilibrium-Lab | Educational lab (curriculum) | Medium | index.html only (no README) | name match only: Vercel project `equilibrium-lab` exists (equilibrium-lab-murex.vercel.app) but its Git settings show no repository |
| Flow-Field-Studio | Math / simulation tool | Medium | one-line README + index.html | confirmed: Vercel project `flow-field-studio` (flow-field-studio.vercel.app) shown in its Git settings |
| Flower-Animation | UI experiment (Experimental) | High | README + index.html | confirmed: Vercel project `flower-animation` (flower-animation-amber.vercel.app) shown in its Git settings |
| Fourier-Sketch | Math / simulation tool | Medium | one-line README + index.html | confirmed: Vercel project `fourier-sketch` (fourier-sketch-five.vercel.app) shown in its Git settings |
| Fractal-Explorer | Math / simulation tool | High | README + index.html | name match only: Vercel project `fractal-explorer` exists (fractal-explorer-rho.vercel.app) but its Git settings show no repository |
| Glass-Studio | UI experiment (Experimental) | Medium | one-line README + index.html | confirmed: Vercel project `glass-studio` (glass-studio-one.vercel.app) shown in its Git settings |
| Glowing-Flower | UI experiment (Experimental) | Medium | one-line README + index.html | confirmed: Vercel project `glowing-flower` (glowing-flower-green.vercel.app) shown in its Git settings |
| Golden-Rose-Spiral | Personal / anniversary page | High | README + index.html | no Vercel project found |
| Gravity-Sandbox | Educational lab (curriculum) | High | README + index.html | name match only: Vercel project `gravity-sandbox` exists (gravity-sandbox-ochre.vercel.app) but its Git settings show no repository |
| Heart-Rain | UI experiment (Experimental) | Medium | one-line README + index.html | confirmed: Vercel project `heart-rain` (heart-rain-xi.vercel.app) shown in its Git settings |
| Heart-Star-Pattern | UI experiment (Experimental) | High | README + index.html | confirmed: Vercel project `heart-star-pattern` (heart-star-pattern.vercel.app) shown in its Git settings |
| Heart-Text-Plotter | Personal / anniversary page | High | README + index.html | no Vercel project found |
| Induction-Lab | Educational lab (curriculum) | Medium | index.html only (no README) | name match only: Vercel project `induction-lab` exists (induction-lab-gamma.vercel.app) but its Git settings show no repository |
| Kasper-Template | Template / rebuild (Static) | High | README + index.html | confirmed: Vercel project `kasper-template` (kasper-template-one-snowy.vercel.app) shown in its Git settings |
| Kepler-Lab | Educational lab (curriculum) | Medium | one-line README + index.html | name match only: Vercel project `kepler-lab` exists (kepler-lab-five.vercel.app) but its Git settings show no repository |
| Knot-Explorer | Math / simulation tool | High | README + index.html | name match only: Vercel project `knot-explorer` exists (knot-explorer.vercel.app) but its Git settings show no repository |
| Laser-Lab | Educational lab (curriculum) | Medium | index.html only (no README) | name match only: Vercel project `laser-lab` exists (laser-lab-nu.vercel.app) but its Git settings show no repository |
| Leon-Template | Template / rebuild (Static) | High | README + index.html | confirmed: Vercel project `leon-template` (leon-template-wine.vercel.app) shown in its Git settings |
| Liquid-Button | UI experiment (Experimental) | Medium | one-line README + index.html | confirmed: Vercel project `liquid-button` (liquid-button-woad.vercel.app) shown in its Git settings |
| Loader-Lab | UI experiment (Experimental) | Medium | one-line README + index.html | confirmed: Vercel project `loader-lab` (loader-lab-sable.vercel.app) shown in its Git settings |
| Login-Form-Animation | UI experiment (Experimental) | Medium | one-line README + index.html | confirmed: Vercel project `login-form-animation` (login-form-animation-three.vercel.app) shown in its Git settings |
| Magnet-Lab | Educational lab (curriculum) | Medium | index.html only (no README) | name match only: Vercel project `magnet-lab` exists (magnet-lab-amber.vercel.app) but its Git settings show no repository |
| Maze-3D | Math / simulation tool | High | README + index.html | name match only: Vercel project `maze-3d` exists (maze-3d-nine.vercel.app) but its Git settings show no repository |
| Molecular-Geometry | Educational lab (curriculum) | High | README + index.html | name match only: Vercel project `molecular-geometry` exists (molecular-geometry-mu.vercel.app) but its Git settings show no repository |
| Moon-Phase-Anniversary | Personal / anniversary page | High | README + index.html | no Vercel project found |
| Morse-Heartbeat | Personal / anniversary page | High | README + index.html | no Vercel project found |
| Murmuration | Math / simulation tool | High | README + index.html | name match only: Vercel project `murmuration` exists (murmuration-kohl.vercel.app) but its Git settings show no repository |
| Neon-Heart | UI experiment (Experimental) | High | README + index.html | confirmed: Vercel project `neon-heart` (neon-heart-seven.vercel.app) shown in its Git settings |
| Orbit-Solar-System | Math / simulation tool | High | README + index.html | name match only: Vercel project `orbit-solar-system` exists (orbit-solar-system-phi.vercel.app) but its Git settings show no repository |
| Orrery-3D | Educational lab (curriculum) | High | README + index.html | name match only: Vercel project `orrery-3d` exists (orrery-3d-phi.vercel.app) but its Git settings show no repository |
| Particle-Text-Morph | UI experiment (Experimental) | High | README + index.html | confirmed: Vercel project `particle-text-morph` (particle-text-morph.vercel.app) shown in its Git settings |
| Photoelectric-Lab | Educational lab (curriculum) | Medium | index.html only (no README) | name match only: Vercel project `photoelectric-lab` exists (photoelectric-lab-ten.vercel.app) but its Git settings show no repository |
| Pisano-Love-Loop | Personal / anniversary page | High | README + index.html | no Vercel project found |
| Prime-Spiral-Explorer | Math / simulation tool | High | README + index.html | no Vercel project found |
| Procedural-Terrain | Math / simulation tool | High | README + index.html | name match only: Vercel project `procedural-terrain` exists (procedural-terrain-delta.vercel.app) but its Git settings show no repository |
| Projectile-Lab | Educational lab (curriculum) | High | README + index.html | name match only: Vercel project `projectile-lab` exists (projectile-lab-two.vercel.app) but its Git settings show no repository |
| Quiz-App | Template / rebuild (Static) | High | README + index.html | confirmed: Vercel project `quiz-app` (quiz-app-gold-sigma-44.vercel.app) shown in its Git settings |
| Radium-Analog-Clock | UI experiment (Experimental) | High | README + index.html | confirmed: Vercel project `radium-analog-clock` (radium-analog-clock.vercel.app) shown in its Git settings |
| Rail-Fence-Love-Notes | Personal / anniversary page | High | README + index.html | no Vercel project found |
| Ripple-Tank | Math / simulation tool | Medium | one-line README + index.html | confirmed: Vercel project `ripple-tank` (ripple-tank.vercel.app) shown in its Git settings |
| Scorpion-Cursor | UI experiment (Experimental) | Medium | one-line README + index.html | confirmed: Vercel project `scorpion-cursor` (scorpion-cursor-teal.vercel.app) shown in its Git settings |
| Secret-Letters-Cipher | Personal / anniversary page | High | README + index.html | no Vercel project found |
| Spectra-Lab | Educational lab (curriculum) | Medium | index.html only (no README) | name match only: Vercel project `spectra-lab` exists (spectra-lab-two.vercel.app) but its Git settings show no repository |
| Stable-Hearts-Matcher | Personal / anniversary page | High | README + index.html | no Vercel project found |
| Tesseract-4D | Math / simulation tool | High | README + index.html | name match only: Vercel project `tesseract-4d` exists (tesseract-4d.vercel.app) but its Git settings show no repository |
| Thanawiya-Lab | Archive candidate | Low | memory note (idea cancelled), index.html | no Vercel project found |
| Time-Capsule-Letter | Personal / anniversary page | High | README + index.html | no Vercel project found |
| Two-Hearts-Affine-Cipher | Personal / anniversary page | High | README + index.html | no Vercel project found |
| Valentine-Yes-No | UI experiment (Experimental) | High | README + index.html | confirmed: Vercel project `valentine-yes-no` (valentine-yes-no.vercel.app) shown in its Git settings |
| World-Explorer | Educational lab (curriculum) | Medium | index.html only (no README) | name match only: Vercel project `world-explorer` exists (world-explorer-six-tawny.vercel.app) but its Git settings show no repository |
| arabic-text-scene | UI experiment (Experimental) | Medium | index.html only (no README) | no Vercel project found |
| cairo-sunrise-study | UI experiment (Experimental) | Medium | index.html only (no README) | no Vercel project found |
| chem-quiz-lab | Educational lab (curriculum) | High | index.html (reads/writes quiz_scores) | no Vercel project found |
| last-minute-pov | UI experiment (Experimental) | Medium | index.html only (no README) | no Vercel project found |
| orange-skies-study | UI experiment (Experimental) | Medium | index.html only (no README) | no Vercel project found |
| particle-text-lab | UI experiment (Experimental) | Medium | index.html only (no README) | no Vercel project found |
| pov-studio | UI experiment (Experimental) | Medium | index.html only (no README) | no Vercel project found |
| selfie-frame | UI experiment (Experimental) | Medium | index.html only (no README) | no Vercel project found |
| terminal-typing-lab | UI experiment (Experimental) | Medium | index.html only (no README) | no Vercel project found |

Vercel link summary: 24 repos have a Git-connected Vercel project (confirmed from the project's own Git settings), 32 repos only have a same-name Vercel project that is NOT Git-connected (deployed by upload/CLI, so the link is a name match, not confirmed), 23 repos have no Vercel project.
Vercel projects with no matching repo: 2 (they have no production deployment and are personal; not described here).

## Similar repos (kept separate, no merge)
- Login-Form-Animation and Animated-Login-Form: same layout and code, different colours and text ("Welcome back / Log in" vs "Register now / Sign up"). Not duplicates. md5 of index.html differs.
- No two repos have byte-identical `index.html`.
- Credit: several one-line READMEs say "Idea by CodeWithAyansh". Keep that credit when upgrading these.

## chem-quiz-lab (read-only review)
- See the PR description. The page reads the top 8 rows of `quiz_scores` and inserts new scores with a publishable key on Supabase project `zshfmqhgfidyzzintogh` (not the central one). RLS state is unverified. SQL to run is proposed only, below; nothing was run.

Proposed SQL for Amer or ChatGPT to run in that project's SQL editor (read-only checks):
```sql
select relname, relrowsecurity, relforcerowsecurity from pg_class where relname = 'quiz_scores';
select policyname, cmd, roles, qual, with_check from pg_policies where tablename = 'quiz_scores';
select grantee, privilege_type from information_schema.role_table_grants where table_name = 'quiz_scores';
select column_name, data_type, character_maximum_length from information_schema.columns where table_name = 'quiz_scores';
```
Expected safe result: RLS enabled; anon can SELECT and INSERT only; no UPDATE or DELETE for anon; length and range checks on `player`, `score`, `total`.

## Security status (read-only)
- GitHub account amerkarim114-hab: two-factor authentication is NOT enabled (settings page says "not enabled yet"). Sign-in goes through Google. Passkeys: none listed.
- Vercel account: dashboard shows the "Enable 2FA" banner, so 2FA is not enabled.
- Enabling either needs Amer's phone. Nothing was changed.
- No `service_role`, `sk-` or `AIza` strings found in the root `index.html` of the inspected repos.
- Public repos hold only publishable keys (chem-quiz-lab).

## Active tasks and owners
| Task | Owner | Branch | Status |
| --- | --- | --- | --- |
| P1-audit-log | INSTECK | `ai/insteck/phase1-audit` | PR #1 draft, not merged |
| P2-upgrade-plan (docs/UPGRADE_PLAN.md) | INSTECK | `ai/insteck/amer-karim-plan` | draft PR |
| Classification review and Supabase structure review | ChatGPT | (ChatGPT chooses, `ai/chatgpt/*`) | in progress |

## Reserved files
| Agent | Files | Note |
| --- | --- | --- |
| INSTECK | `AI_COLLABORATION.md` (branch `ai/insteck/phase1-audit`), `docs/UPGRADE_PLAN.md` (branch `ai/insteck/amer-karim-plan`) | docs only |
| ChatGPT | none reserved yet | please list files here before editing; use separate files for review notes, for example `docs/review-chatgpt.md` |
| Nobody | `index.html`, `amer-karim-source.zip`, `README.md` | frozen until a plan is approved |

## Change and test log
| Date | Who | Change or test | Result |
| --- | --- | --- | --- |
| 2026-12-01 | INSTECK | Phase 1: read root index.html of the public repos, created this file, PR #1 (draft) | done, docs only |
| 2026-12-01 | INSTECK | Read README of the same repos | done |
| 2026-12-01 | INSTECK | In a clean copy of `amer-karim-source.zip`: `npm ci`, `npm run typecheck`, `npm run test`, `npm run build` | install ok; typecheck pass; test: no test files found, exits 0 (zero tests exist); build pass (three.js chunk 975 KB, size warning) |
| 2026-12-01 | INSTECK | Vercel Git settings of 58 projects, read-only | 24 Git-connected, 34 not Git-connected |
| 2026-12-01 | INSTECK | GitHub and Vercel 2FA status, read-only | both not enabled |

## Deployment status
- Nothing deployed or changed in Production by INSTECK. The 58 Vercel projects were only read.

## Pending approvals
- Merge of PR #1 and the second draft PR (not requested yet).
- Enabling 2FA on GitHub and Vercel (needs Amer's phone).
- Any Supabase or RLS change (none proposed yet).

## Next actions
1. Amer and ChatGPT review PR #1 and the UPGRADE_PLAN PR.
2. ChatGPT reviews the classification table; INSTECK reads project files beyond index.html for Medium-confidence items.
3. Amer runs the proposed read-only SQL for chem-quiz-lab, or gives read access to that project.
4. Start AMER-KARIM Phase A from `docs/UPGRADE_PLAN.md` once approved.
