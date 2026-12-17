<!-- ak-author -->
<p align="center">
  <a href="https://eng-amer-karim.vercel.app"><img src="author.png" width="88" height="88" alt="Eng. Amer Karim"></a><br>
  <a href="https://eng-amer-karim.vercel.app"><b>Eng. Amer Karim</b> — Senior 2027 · One Day or Day One</a>
</p>

---

# AMER KARIM — Personal Digital Ecosystem

Engineering hub, AI lab, projects, 3D experiences and a digital library in one bilingual
system (English + Arabic with full RTL). Built by Amer Karim.

**Live:** https://amerkarim114-hab.github.io/AMER-KARIM/

## What is in this repository

| Path | What it is |
| --- | --- |
| `index.html` | The deployed build of the public site (self-contained single file) |
| `amer-karim-source.zip` | The full source tree at this commit: web app, API, docs, CI |
| `docs/` (inside the archive) | Architecture, stack, database schema, API, UI/UX, security, roadmap, integrations, deployment |

## Stack

React 18 + TypeScript + Vite, three.js through @react-three/fiber, Framer Motion,
custom design system with CSS tokens. API: Fastify + Prisma + PostgreSQL with Argon2id
sessions and role-based access. Tests: Vitest. CI: GitHub Actions.

## Honest status

- The public site is a static build. Everything that needs a server (contact delivery,
  AI chat, admin) is wired to an API client and shows an explicit not-connected state until
  `VITE_API_BASE_URL` points at a running instance.
- No API keys, SMTP credentials or personal addresses are in this repository; they are
  environment variables, documented in `.env.example` inside the archive.
- No personal photos are used anywhere in the design.

## Run it locally

```bash
unzip amer-karim-source.zip && cd amer-karim
npm install
npm run dev          # http://localhost:5173
npm run typecheck
npm run build
```
