# Development roadmap

Status words: **done** means built and verified on this machine; **in progress**; **planned**
means designed here but not built. Nothing moves to done without its verification step.

## Phase 1 — Planning (done when this file is committed)

- [x] Requirements read and restated (`00-overview.md`)
- [x] Architecture and stack chosen with reasons (`01`, `02`)
- [x] Folder structure (`03`), database schema (`04`), API surface (`05`)
- [x] UI/UX system (`06`), security plan (`07`), integrations (`09`), deployment (`10`)

## Phase 2 — Design system and shell

- [x] Tokens, typography, base styles, RTL support
- [x] Component library: buttons, fields, cards, tags, tabs, modal, toast, skeleton,
      empty/error states, pagination
- [x] App shell: header with locale switch and section nav, footer, route transitions

## Phase 3 — Public experience

- [x] Home (hero, identity, vision, featured projects, AI, 3D preview, library preview,
      philosophy, contact)
- [x] Engineering hub with topics, concepts and a live calculator
- [x] AI Lab: prompt library, experiments, tools directory, chat surface with honest
      not-configured state
- [x] Projects hub with filters, search and detail pages
- [x] 3D Experiences with real interactive scenes and a no-WebGL fallback
- [x] Digital Library with search, facets, reading progress and favorites (local storage
      until the API is connected)
- [x] Contact form with client and server validation

## Phase 4 — Backend

- [ ] Prisma schema and first migration against a real PostgreSQL instance
- [ ] Auth (login, logout, me, password change) with Argon2id and sessions
- [ ] Content, projects, library, messages routes with RBAC
- [ ] Admin API with audit logging
- [ ] AI proxy route with rate limits and provider key from env
- [ ] Mail notification on new message when SMTP env is present

## Phase 5 — Verification

- [x] Type-check, lint and production build of the web app
- [ ] API unit and integration tests (Vitest) against a test database
- [ ] End-to-end pass of the public routes in a real browser
- [ ] Accessibility pass (keyboard, contrast, landmarks)
- [ ] Lighthouse run on the deployed build

## Phase 6 — Deployment

- [x] Static build verified and published to GitHub Pages
- [ ] API deployed to a Node host with managed PostgreSQL
- [ ] Environment variables set on the host, health check green
- [ ] Custom domain and HTTPS (owner's decision)

## Known gaps that need the owner

- A Node host for the API and a PostgreSQL instance (free tiers exist; needs his account).
- An AI provider key if the chat should answer for real.
- SMTP or an email API key if contact notifications should leave the server.
