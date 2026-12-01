# Folder structure

```
amer-karim/
├── apps/
│   ├── web/                        # static SPA, the public experience
│   │   ├── public/                 # favicon, og image, robots.txt, 404.html
│   │   ├── src/
│   │   │   ├── app/                # shell, router, providers
│   │   │   ├── components/         # design-system components
│   │   │   ├── features/           # engineering, ai, projects, experiences, library
│   │   │   ├── hooks/
│   │   │   ├── locales/            # en.ts, ar.ts, typed keys
│   │   │   ├── services/           # typed API clients with offline results
│   │   │   ├── styles/             # tokens.css, base.css
│   │   │   ├── types/
│   │   │   └── content/            # curated static content (topics, prompts, tools)
│   │   ├── index.html
│   │   └── vite.config.ts
│   └── api/                        # Fastify service
│       ├── prisma/
│       │   ├── schema.prisma
│       │   └── migrations/
│       ├── src/
│       │   ├── plugins/            # auth, rate-limit, errors, logging, security
│       │   ├── routes/             # auth, projects, engineering, library, messages, admin
│       │   ├── services/
│       │   ├── repositories/
│       │   ├── lib/                # env, mail, ai client, hashing
│       │   └── server.ts
│       └── tests/
├── packages/
│   └── shared/                     # Zod schemas + shared types
├── docs/                           # this plan
├── .github/workflows/ci.yml
├── .env.example
├── .gitignore
├── package.json                    # npm workspaces
└── README.md
```

## Where the brief's structure differs, and why

- `src/app/[locale]/...` from the brief is a Next.js convention. Here the locale is a
  route segment handled by `react-router-dom` and a `LocaleProvider`; the feature folders
  keep the same names (`engineering`, `ai`, `projects`, `experiences`, `library`).
- `src/modules` and `src/features` collapse into `features/`: one folder per section with
  its components, data and hooks. Splitting them would create two homes for the same code.
- `src/config` becomes `src/services/config.ts` plus `.env` variables, so configuration has
  exactly one entry point on each side.
- `admin/` lives in the API (`routes/admin`, `services/admin`) because the panel is served
  by the same static app but every action it performs is a server call; the UI for it is
  `features/admin` behind an RBAC guard.
