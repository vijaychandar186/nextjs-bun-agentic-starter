# nextjs-app-router-typescript-tailwind-shadcn-i18n-eslint-oxlint-prettier-husky-bun-docker-agentic-starter

A minimal, production-ready Next.js 16 starter template with opinionated tooling — linting, formatting, git hooks, Docker, devcontainer, i18n, a full theme/scheme system, and AI agent configuration out of the box.

## Stack

| Area             | Technology                                                 |
| ---------------- | ---------------------------------------------------------- |
| Framework        | Next.js 16 (App Router, Turbopack, `output: 'standalone'`) |
| Language         | TypeScript 6 (strict mode)                                 |
| Runtime / PM     | Bun                                                        |
| Styling          | Tailwind CSS v4                                            |
| Components       | shadcn/ui (radix-mira style)                               |
| Icons            | Tabler Icons                                               |
| i18n             | next-intl (en, ta, hi)                                     |
| Theming          | next-themes (light / dark / system)                        |
| Linting          | ESLint 10 + oxlint                                         |
| Formatting       | oxfmt (TS/JS) + Prettier 3 (CSS/JSON/MD)                   |
| Git hooks        | Husky + lint-staged                                        |
| Containerization | Docker + devcontainer                                      |

## Features

- **10 color schemes** — vercel, claude, neobrutualism, supabase, mono, notebook, light-green, zen, astro-vista, whatsapp
- **Theme toggle** — light / dark / system with view-transition wave effect, no flash on refresh
- **Scheme selector** — persisted via cookie, applied server-side to avoid FOUC
- **Collapsible sidebar** — icon mode, cookie-persisted state
- **Infobar** — collapsible contextual info panel, route-aware (auto-clears on navigation), cookie-persisted state, toggled via `Ctrl/Cmd+I`
- **9 Google Fonts** — loaded via `next/font`, scoped per scheme (Geist, Geist Mono, Inter, JetBrains Mono, Fira Code, DM Sans, Space Mono, Outfit, Architects Daughter)
- **Internationalization** — `/en`, `/ta`, `/hi` routes via next-intl, easy to extend
- **Dual linting** — oxlint for fast TS/JS checks, ESLint for Next.js rules
- **Split formatting** — oxfmt for TS/JS, Prettier for CSS/JSON/MD
- **Pre-commit hooks** — Husky + lint-staged enforce formatting on every commit
- **Docker** — multi-stage Dockerfile and a Bun-specific variant
- **Dev container** — VS Code devcontainer with post-create setup
- **AI agent config** — `.claude/` and `.agents/` with skills for Claude Code, shadcn, Next.js patterns, and more
- **Dependabot** — automated dependency updates via `.github/dependabot.yml`

## Getting Started

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

```bash
bun dev              # Dev server with Turbopack
bun build            # Production build
bun start            # Start production server
bun lint             # oxlint + ESLint
bun lint:fix         # ESLint fix + format
bun lint:strict      # ESLint with zero warnings allowed
bun format           # oxfmt (TS/JS) + Prettier (CSS/JSON/MD)
bun format:check     # Check formatting without writing
```

## Project Structure

```
messages/                   # i18n translation files
├── en.json
├── ta.json
└── hi.json

src/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx      # Locale layout (html lang, fonts, providers)
│   │   └── page.tsx        # Home page
│   ├── globals.css         # Tailwind imports + theme/scheme CSS
│   └── global-error.tsx
├── components/
│   ├── appearance/         # ThemeToggle, SchemeSelector, ActiveSchemeProvider
│   ├── layout/             # AppSidebar, Header, InfobarProviderWithCookie
│   └── ui/                 # shadcn/ui components (includes infobar.tsx)
├── i18n/
│   ├── routing.ts          # Locale definitions
│   └── request.ts          # Server-side i18n config
├── lib/
│   ├── font.config.ts      # All 9 Google Font variables
│   └── utils.ts            # cn() utility
├── styles/
│   ├── scheme.css          # Aggregates all scheme imports
│   └── schemes/            # One CSS file per color scheme (10 total)
└── proxy.ts                # next-intl locale routing

.claude/                    # Claude Code configuration
├── settings.json
└── skills/                 # Installed skills (shadcn, Next.js, design, etc.)

.agents/                    # Agent configuration (mirrors .claude/skills)

.devcontainer/              # VS Code devcontainer
.husky/                     # Git hooks (pre-commit, pre-push)
.github/
└── dependabot.yml          # Automated dependency updates
```

## Internationalization

Locales are defined in `src/i18n/routing.ts`. To add a locale:

1. Add the locale code to the `locales` array in `src/i18n/routing.ts`
2. Create `messages/<locale>.json` with your translations
3. Rebuild — middleware handles routing automatically

## Color Schemes

Schemes are CSS files in `src/styles/schemes/`. Each file defines CSS variables scoped to `[data-theme='<name>']`. The active scheme is persisted in a cookie and applied server-side, so there is no flash on page load.

To add a scheme, create a new CSS file and import it in `src/styles/scheme.css`.

## Docker

```bash
# Standard Node image
docker build -t my-app .
docker run -p 3000:3000 my-app

# Bun image
docker build -f Dockerfile.bun -t my-app-bun .
docker run -p 3000:3000 my-app-bun
```

## AI Agent Configuration

This template ships with `.claude/` and `.agents/` directories pre-configured for use with Claude Code and other AI coding agents:

- **Skills** — shadcn/ui management, Next.js best practices, frontend design, Vercel composition patterns, TanStack Form, and more
- **`CLAUDE.md`** — Claude Code project instructions (links to `AGENTS.md`)
- **`AGENTS.md`** — Full reference for AI agents: structure, conventions, commands

## Dev Container

Open in VS Code with the Dev Containers extension. The `post-create.sh` script runs `bun install` automatically on container creation.
