# Technology stack

Chosen for the constraint in `01-architecture.md`: static public site, real server,
one language across both.

| Layer | Choice | Why |
| --- | --- | --- |
| Language | TypeScript 5, `strict` | One type system for client, server and shared schemas |
| Web build | Vite | Fast, no framework runtime tax, produces plain files for Pages |
| UI | React 19 + CSS custom properties + Tailwind utilities | Component model without a heavy design-system dependency; tokens stay readable |
| Motion | Framer Motion | Declarative transitions with reduced-motion support |
| 3D | three.js, `@react-three/fiber`, `@react-three/drei` | Real scenes, lazy loaded per route |
| Routing | react-router-dom | Locale-prefixed routes, static-host friendly |
| Forms | react-hook-form + Zod resolver | Same schema as the server |
| API | Fastify 5 | Small, fast, first-class schema validation and plugin model |
| ORM | Prisma | Typed queries, migrations, readable schema |
| Database | PostgreSQL | Relational fit for projects, library, users, logs |
| Auth | Argon2id password hashing, HTTP-only cookie sessions, RBAC | Server-side checks only |
| Validation | Zod (shared package) | One definition, both sides |
| Logging | pino | Structured JSON, request ids |
| Tests | Vitest (unit/integration) | Fast default, real assertions |
| CI | GitHub Actions | Type-check, lint, test, build on every push |

## Deliberately not used

- **No Next.js**: see the architecture note; the deploy target cannot run a server.
- **No component library** (MUI, shadcn): the design system here is small and specific;
  a library would fight the identity and add weight.
- **No i18n library**: two locales and typed dictionaries are enough, and it keeps the
  RTL switch under our control.
- **No global state library**: locale and theme contexts cover what exists.

## Version policy

Versions are pinned in `package.json` and locked in `package-lock.json`. Anything that
needs a service credential is documented in `09-integrations.md` with the exact variables.
