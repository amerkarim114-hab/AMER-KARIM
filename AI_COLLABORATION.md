# AI_COLLABORATION.md

Shared coordination log for AMER ECOSYSTEM. Owner and final approver: Amer Karim.
Agents: INSTECK (this log's author) and ChatGPT (reviewer). Last update: 2026-12-01.

## Rules
- One branch per task: `ai/insteck/<task-id>`. No two agents edit the same file at once.
- No merge, deploy, deletion, Production change, database or RLS change without Amer's approval.
- No secrets in this repo or in chat (no Supabase service role key, API keys or env values).
- Nothing counts as done without a test or other evidence listed below.

## Current project status (Phase 1 - Audit, read-only)
- GitHub: 82 repositories under amerkarim114-hab (81 public, 1 private: Habiba-Amer). Read access verified through the GitHub API.
- Two `for-mariam-*` repos are out of scope and must not be touched.
- Vercel: 58 projects reported in the Supabase index. Not yet cross-checked in this log.
- Supabase `amer-ecosystem-core` (ref njygwyhwpinaehijrbtp): index rows (82 repos, 58 Vercel, 84 apps, 140 integrations) are not yet verified by INSTECK. No service role key is available to INSTECK and none should be shared.

## Classification (draft, by repo name and entry file, to be confirmed)
- Educational labs (curriculum): Acid-Lab, Equilibrium-Lab, Electrochemistry-Lab, Circuit-Lab, Magnet-Lab, Induction-Lab, AC-Lab, Photoelectric-Lab, Spectra-Lab, Laser-Lab, Electronics-Lab, Body-Lab, Projectile-Lab, chem-quiz-lab, Kepler-Lab, Gravity-Sandbox, Orrery-3D, World-Explorer, Atom-Orbitals, Molecular-Geometry, DNA-Helix.
- Math/simulation tools: Fractal-Explorer, Knot-Explorer, Tesseract-4D, Chladni-Plate, Double-Pendulum, Cloth-Simulation, Murmuration, Procedural-Terrain, Maze-3D, Prime-Spiral-Explorer, Fourier-Sketch, Ripple-Tank, Flow-Field-Studio, Bezier-Easing-Lab.
- Personal/anniversary pages: Pisano-Love-Loop, Golden-Rose-Spiral, Time-Capsule-Letter, Moon-Phase-Anniversary, Morse-Heartbeat, Rail-Fence-Love-Notes, Stable-Hearts-Matcher, Heart-Text-Plotter, Two-Hearts-Affine-Cipher, Days-Together-Counter, Secret-Letters-Cipher, Habiba-Amer (private).
- UI experiments / small effects (Experimental): Glowing-Flower, Animated-Login-Form, Login-Form-Animation, Scorpion-Cursor, Liquid-Button, Heart-Rain, Loader-Lab, Glass-Studio, Effects-3D-Studio, Heart-Star-Pattern, Radium-Analog-Clock, Valentine-Yes-No, Flower-Animation, Neon-Heart, Particle-Text-Morph, particle-text-lab, terminal-typing-lab, selfie-frame, last-minute-pov, arabic-text-scene, pov-studio, orange-skies-study, cairo-sunrise-study, Clock-3D, Endless-Labs.
- Templates / rebuilds: Kasper-Template, Leon-Template, Quiz-App, Codewithayansh-Rebuilds.
- Hub / portfolio: AMER-KARIM (this repo, React + Vite source in a zip, static build deployed), DevDeck, Orbit-Solar-System.
- Archive candidate: Thanawiya-Lab (cancelled idea).

## Technical findings (read-only checks of index.html in 80 repos)
1. All repos with a root `index.html` are single-file static pages (0.5 KB to 230 KB). World-Explorer is the largest (about 229 KB).
2. Only `chem-quiz-lab` talks to a backend: Supabase project zshfmqhgfidyzzintogh (not the central `amer-ecosystem-core`), using a publishable key in client code. That is acceptable only if RLS on `quiz_scores` limits writes. RLS has not been reviewed.
3. No service role key, `sk-` key or `AIza` key found in any root index.html.
4. So the "integration" with the central backend is an index only. No site is connected to `amer-ecosystem-core` yet.
5. `AMER-KARIM` has no readable root index.html through the API (file too large for the content endpoint). Source is in `amer-karim-source.zip` and has not been opened.
6. No open or closed pull requests existed in AMER-KARIM before this one.
7. Checks not done yet: repo-by-repo README quality, broken links, Lighthouse, mobile layout, whether each repo has a matching Vercel project.

## Active tasks
| Task | Owner | Branch | Files reserved | Status |
| --- | --- | --- | --- | --- |
| P1-audit-log | INSTECK | ai/insteck/phase1-audit | AI_COLLABORATION.md | PR open, awaiting Amer |

## Proposed parallel tasks (need Amer's approval)
- INSTECK: Vercel-to-repo mapping, then per-repo build and link checks (read-only).
- INSTECK: chem-quiz-lab Supabase review (read-only RLS policy review, no changes).
- ChatGPT: review the classification above; review the Supabase index tables against the real repos.
- Later (Phase 3): AMER-KARIM as the gateway site, reading the index through a read-only public view, no keys in the browser.

## Completed tasks
- None.

## Security concerns
- Publishable key in chem-quiz-lab: check RLS.
- Service role key must stay server-side only. It is not available to INSTECK.

## Pending approvals
- Merge of this PR.
- Scope, wiring model and starting point for the ecosystem (the three open decisions in Amer's plan).

## Test results
- None yet. Phase 1 is read-only.

## Deployment status
- Not deployed. This PR changes only a Markdown file.

## Next actions
1. Amer reviews this PR.
2. Vercel inventory and mapping.
3. Pick the first project to improve once the mapping exists.
