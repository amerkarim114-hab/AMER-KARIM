# UI/UX blueprint

## Design tokens

| Token | Value | Use |
| --- | --- | --- |
| `--navy-900` | `#05080f` | Page background |
| `--navy-800` | `#0a1220` | Section background |
| `--navy-700` | `#101b2e` | Cards |
| `--navy-600` | `#17263c` | Hover, borders strong |
| `--silver-100` | `#e8ecf2` | Primary text |
| `--silver-300` | `#a8b3c4` | Secondary text |
| `--silver-500` | `#6d7a8d` | Muted text, captions |
| `--white` | `#ffffff` | Emphasis, headings |
| `--orange-500` | `#f08a24` | Accent, active state, focus ring |
| `--orange-300` | `#ffb765` | Accent text on dark |
| `--line` | `rgba(232,236,242,.12)` | Hairlines |
| `--ok` | `#3fb27f` | Success |
| `--warn` | `#e0a83a` | Warning |
| `--bad` | `#e2564d` | Error |

Orange is rationed: one accent per screen region. Everything else is navy, silver, white.

## Typography

- Display: `Space Grotesk` — headings, numerals, the name lockup.
- Text: `Inter` — body, UI.
- Arabic: `IBM Plex Sans Arabic` for both roles, with `letter-spacing: 0` and larger line height.
- Scale: 12 / 14 / 16 / 18 / 22 / 28 / 36 / 48 / 64, line height 1.5 body, 1.15 display.
- Numerals in data views use tabular figures.

## Spacing and grid

4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96. Content max width 1200px, 12-column grid on
desktop, 8 on tablet, 4 on mobile, 24px gutters.

## Breakpoints

| Name | Width | Notes |
| --- | --- | --- |
| `sm` | 640 | Single column, stacked cards |
| `md` | 768 | Two columns, condensed nav |
| `lg` | 1024 | Full nav, three columns |
| `xl` | 1280 | Wide grids, side panels |

Mobile is designed, not shrunk: navigation becomes a sheet, 3D scenes reduce pixel ratio and
expose touch controls, tables become stacked rows with labels.

## Components

`Button` (primary, secondary, ghost, danger; sizes sm/md; loading and disabled states),
`Card`, `SectionHeader`, `Tag`, `Field` (label, hint, error, required marker), `Select`,
`Modal`, `Drawer`, `Tabs`, `Table`, `Pagination`, `Toast`, `Badge`, `Skeleton`, `EmptyState`,
`ErrorState`, `ProgressBar`, `LanguageSwitch`, `ThemeSwitch`, `StatBlock`, `Timeline`,
`CodeBlock`, `Breadcrumbs`.

Every component defines: default, hover, focus-visible, active, disabled, loading and error
where it applies. Focus rings use the accent colour at 2px with 2px offset, never removed.

## Section layouts

- **Home**: hero (name lockup, four-line identity, "Building ideas into reality."), then
  engineering vision, featured projects, AI technologies, 3D preview, library preview,
  philosophy, contact, footer. Each section is a band with its own rhythm; nothing is a
  wall of identical cards.
- **Engineering**: topic list with level filter and search, topic detail with concepts,
  a live calculator and a visual explanation.
- **AI Lab**: tabs for chat, prompts, experiments, tools. Chat states: not configured,
  ready, streaming, error, rate limited. Prompt library is fully usable offline.
- **Projects**: filter rail (category, status, year, tech), search, cards with status dot,
  detail page with gallery, features, stack and links.
- **3D Experiences**: full-bleed scene with a control bar (rotate, zoom, reset, pause),
  scene description, and a fallback diagram when WebGL is missing.
- **Library**: search + facet filters, list/table toggle, item detail with reading progress,
  favorites.
- **Admin**: sidebar sections from the brief, tables with inline status, destructive actions
  behind a confirm dialog that names the item.

## States

- **Loading**: skeletons that match the final layout, never a spinner over an empty page.
- **Empty**: one sentence saying what would appear here and the action that creates it.
- **Error**: what failed, whether retrying can help, and a retry button; request id shown
  small for support.
- **Offline/not configured**: an explicit panel naming the missing capability, no fake data.

## Accessibility

Semantic landmarks, one `h1` per page, labelled controls, `aria-live` for async results,
keyboard paths for every interactive element, visible focus, 4.5:1 minimum contrast,
`prefers-reduced-motion` honoured (transforms and parallax disabled, opacity fades kept).
