# Database schema

PostgreSQL through Prisma. Every table has `createdAt` / `updatedAt`; soft-deletable
content uses `deletedAt` so an admin delete can be undone.

## Identity and access

| Table | Key columns | Notes |
| --- | --- | --- |
| `User` | `id`, `email` (unique), `passwordHash`, `name`, `role`, `isActive`, `lastLoginAt` | Roles: `OWNER`, `EDITOR`, `VIEWER`. Argon2id hashes only |
| `Session` | `id`, `userId`, `tokenHash` (unique), `expiresAt`, `ip`, `userAgent` | Opaque token in an HTTP-only cookie; only its hash is stored |
| `AuditLog` | `id`, `actorId`, `action`, `entity`, `entityId`, `meta` (jsonb), `ip` | Every admin write appends one row |

## Projects

| Table | Key columns |
| --- | --- |
| `Project` | `id`, `slug` (unique), `name`, `summary`, `description`, `category`, `status`, `repoUrl`, `liveUrl`, `coverImage`, `featured`, `year`, `sortOrder` |
| `ProjectTech` | `projectId`, `label` (join table, ordered) |
| `ProjectImage` | `projectId`, `url`, `alt`, `sortOrder` |

`category` ∈ Engineering, AI, Software, Web, Creative, Experimental.
`status` ∈ idea, building, live, archived.

## Engineering hub

| Table | Key columns |
| --- | --- |
| `Topic` | `id`, `slug`, `titleEn`, `titleAr`, `summaryEn`, `summaryAr`, `bodyEn`, `bodyAr`, `level`, `published` |
| `Concept` | `id`, `topicId`, `termEn`, `termAr`, `definitionEn`, `definitionAr` |
| `Resource` | `id`, `topicId`, `title`, `url`, `kind` (article, video, paper, tool) |

## AI Lab

| Table | Key columns |
| --- | --- |
| `Prompt` | `id`, `slug`, `titleEn`, `titleAr`, `body`, `tags[]`, `model`, `isPublic` |
| `Experiment` | `id`, `slug`, `titleEn`, `titleAr`, `goal`, `notes`, `status` |
| `AiConversation` | `id`, `userId`, `title`, `model`, `createdAt` |
| `AiMessage` | `id`, `conversationId`, `role`, `content`, `tokensIn`, `tokensOut` |

Conversations are per user and never public. No API key is stored in these tables.

## Digital library

| Table | Key columns |
| --- | --- |
| `LibraryItem` | `id`, `slug`, `title`, `author`, `kind` (book, article, research, doc, tutorial, note, reference), `language`, `description`, `fileUrl`, `externalUrl`, `pages`, `tags[]`, `published` |
| `ReadingProgress` | `userId`, `itemId`, `percent`, `lastReadAt` (unique per pair) |
| `Favorite` | `userId`, `itemId` (unique per pair) |

Uploads are stored outside the database (object storage or disk) with the file metadata in
`LibraryItem`; allowed types and size limits live in `07-security.md`.

## Messages

| Table | Key columns |
| --- | --- |
| `Message` | `id`, `name`, `email`, `subject`, `body`, `status` (new, read, replied, spam), `ip`, `userAgent`, `notifiedAt` |

## Settings

| Table | Key columns |
| --- | --- |
| `Setting` | `key` (unique), `value` (jsonb) | Site name, contact address, feature flags such as `aiEnabled` |

## Relations that matter

- `User 1─n Session`, `User 1─n AiConversation`, `User 1─n ReadingProgress`, `User 1─n Favorite`.
- `Topic 1─n Concept`, `Topic 1─n Resource`.
- `Project 1─n ProjectTech`, `Project 1─n ProjectImage`.
- Deleting a `User` cascades to sessions, conversations, progress and favorites.

## Indexes

- `Project(slug)`, `Project(category, status)`, `LibraryItem(kind, published)`,
  `Message(status, createdAt)`, `AuditLog(createdAt)`, `AiMessage(conversationId, createdAt)`.
- Full-text search on `LibraryItem` and `Project` uses a `tsvector` column with a GIN index
  (title + description, English and Arabic configurations).
