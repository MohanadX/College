# Progress Tracker

Update this file after every meaningful implementation change.

## Current Phase

**Setup & Context Initialization** (complete)

## Current Goal

Set up the project foundation before building features:
1. Install missing dependencies (shadcn/ui, Zod, Lucide React)
2. Configure Prisma schema with College, Course, Placement, Review models
3. Set up PostgreSQL connection (Prisma Postgres or local)
4. Create seed data (30+ realistic Indian colleges)
5. Configure global CSS tokens from `ui-context.md`

## Completed

- [x] Next.js 16 project initialized with TypeScript + TailwindCSS v4
- [x] Prisma v7 + TanStack Query v5 added to dependencies
- [x] All context files filled with project-specific content
- [x] AI skills installed: Prisma (cli, client-api, database-setup, postgres, upgrade-v7), Vercel (cli, compose, optimize, react-best-practices, view-transitions), web-design-guidelines, writing-guidelines

## In Progress

- [ ] Prisma schema definition (College, Course, Placement, Review models)
- [ ] Database connection setup

## Next Up

1. **Foundation** — Install shadcn/ui, Zod, Lucide React; configure CSS tokens in `globals.css`
2. **Database** — Define Prisma schema, run first migration, seed 30+ colleges
3. **Feature 1: Listing** — `GET /api/colleges`, `app/colleges/page.tsx` with search + filters
4. **Feature 2: Detail** — `GET /api/colleges/[slug]`, `app/colleges/[slug]/page.tsx` with tabs
5. **Feature 3: Compare** — `GET /api/compare`, `app/compare/page.tsx` with compare table
6. **Polish** — Homepage hero, navbar, footer, responsive pass, deploy to Vercel

## Open Questions

- **Database provider**: Use Prisma Postgres (cloud) or local PostgreSQL? Decide before running first migration.
  - Recommendation: Prisma Postgres for zero-config cloud setup compatible with Vercel deployment.
- **Image strategy**: Use placeholder image service (e.g., `picsum.photos`) for college thumbnails in seed data?
  - Recommendation: Yes — use stable placeholder URLs until real assets are available.
- **Search strategy**: Use Prisma `contains` + `mode: 'insensitive'` (ilike) for MVP or PostgreSQL full-text search?
  - Recommendation: Start with `contains` — simple, correct, fast enough for the dataset size.
- **Pagination type**: Cursor-based or offset-based?
  - Decision: **Offset-based** (`skip`/`take`) — simpler for filter + search combinations.

## Architecture Decisions

- **Next.js App Router** — Chosen for Server Components (data fetching without client bundles), streaming, and Suspense.
- **TailwindCSS v4** — Already installed. Uses `@import "tailwindcss"` syntax (no `tailwind.config.js`).
- **Prisma v7** — Already installed. Requires driver adapter (see `prisma-upgrade-v7` skill for breaking changes).
- **TanStack Query v5** — For client-side state (search/filter URL sync, compare selection state).
- **No auth in MVP** — All API routes are public read-only for the 3 chosen features.
- **Dark-only UI** — Academic-practical dark navy + amber accent theme defined in `ui-context.md`.

## Session Notes

- Tech stack is fully defined in `architecture.md`
- UI theme is fully defined in `ui-context.md` (dark navy + amber gold, academic-practical)
- MVP features are: College Listing + Search, College Detail Page, Compare Colleges
- All AI skills are installed under `.agents/skills/` — use the skill loading table in `ai-workflow-rules.md`
- Next step: Set up database connection and define Prisma schema before any UI work
