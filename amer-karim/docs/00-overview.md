# AMER KARIM — Personal Digital Ecosystem

## What this is

One system with five connected sections, not five separate pages:

| Section | What it holds |
| --- | --- |
| Engineering | Topics, concepts, notes, calculators, visual explanations, resources |
| Artificial Intelligence | Chat surface, prompt library, experiments, tools directory, saved runs |
| Projects | Every project with category, stack, status, gallery, repo and live links |
| 3D Experiences | Real interactive scenes, not images labelled 3D |
| Digital Library | Books, articles, research, notes, references, with search and progress |

Everything is bilingual: English (LTR) and Arabic (RTL), with the document direction
flipping with the language, and every section translated, not only the homepage.

## Identity

Premium technology identity. Deep navy, black, white, silver, with restrained orange
accents. Modern engineering aesthetic: dense information, calm surfaces, motion used to
explain a change of state rather than to decorate.

## Rules this project follows

1. No invented achievements, degrees or credentials. The identity is about building and
   learning, not about titles he has not claimed.
2. No personal photos of anyone. Visuals are generated geometry, typography and diagrams.
3. No fake data dressed up as live: if the AI service, the mail service or the database
   is not configured, the interface says so plainly instead of pretending.
4. No secrets in the repository. Every service credential comes from the environment.
5. Nothing is described as deployed, tested or connected unless it was actually run and
   the result observed.

## What runs where

- **Web app** (`apps/web`): static build, deployable to GitHub Pages. Contains the whole
  public experience. Sections that need the server read their state from the API and show
  a clear "not connected" state when it is absent.
- **API** (`apps/api`): Node + Fastify + Prisma + PostgreSQL. Auth, RBAC, content,
  projects, library, messages, admin, activity log. Runs anywhere Node runs; documented
  for Vercel/Render/Fly and for local Docker.
- **Shared** (`packages/shared`): types and validation schemas used by both, so the client
  and the server cannot drift apart.

## Status

Tracked in `docs/08-roadmap.md`. Nothing in these documents claims a phase is complete
before its verification step has actually run.
