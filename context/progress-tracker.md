# Progress Tracker

Update this file after every meaningful implementation change.

## Current Phase

**Database Design** (complete) → next: Prisma schema + migration + seed

## Current Goal

Write the Prisma schema, run the first migration, and seed the database:
1. Write `prisma/schema.prisma` from the confirmed data model in `architecture.md`
2. Set up `DATABASE_URL` in `.env` (Prisma Postgres)
3. Run `npx prisma migrate dev --name init`
4. Write `prisma/seed.ts` with 30+ realistic Indian colleges
5. Run `npx prisma db seed` and verify records in Prisma Studio

## Completed

- [x] Next.js 16 project initialized with TypeScript + TailwindCSS v4
- [x] Prisma v7 + TanStack Query v5 added to dependencies
- [x] `lucide-react`, `react-hook-form`, `@hookform/resolvers`, `zod` installed
- [x] All context files filled with project-specific content
- [x] AI skills installed and custom skills created
- [x] Database design finalized and confirmed (see `architecture.md`)
- [x] `prisma/schema.prisma` written with the confirmed model
- [x] `prisma/seed.ts` script written to populate 30+ colleges with relationships
- [x] `package.json` updated with Prisma seed command using `tsx`
- [x] Fixed Prisma Client initialization error in `seed.ts` to correctly use the `pg` driver adapter

## In Progress

- [ ] Run `npx prisma migrate dev --name init` and seed (Currently blocked: `DATABASE_URL` in `.env` is unreachable)

## Next Up

1. **Database** — Fix PostgreSQL connection, run migration, and seed
2. **Foundation** — Install shadcn/ui, configure CSS tokens in `globals.css`, set up `lib/db.ts`
3. **Feature 1: Listing** — `GET /api/colleges`, `app/colleges/page.tsx` with search + filters
4. **Feature 2: Detail** — `GET /api/colleges/[slug]`, `app/colleges/[slug]/page.tsx` with tabs
5. **Feature 3: Compare** — `GET /api/compare`, `app/compare/page.tsx` with compare table
6. **Polish** — Homepage hero, navbar, footer, responsive pass, Vercel deployment

## Resolved Decisions

| Question | Decision | Rationale |
|---|---|---|
| Database provider | **Prisma Postgres** (cloud) | Zero-config, integrates directly with Vercel; no local DB setup needed |
| `fees` column | **Single `Int` column** on `College` | MVP simplicity; revisit as `feesMin`/`feesMax` when range filters are needed |
| `topRecruiters` storage | **JSON string** on `Placement` | Not queryable but display-only for MVP; no join table overhead needed |
| Review authorship | **`authorName` plain string** | No auth in MVP scope; add `userId` FK when Clerk/NextAuth lands |
| Compare persistence | **Query-time join, URL state** | No `SavedComparison` table; selection lives in URL `?compare=id1,id2` |
| Search approach | **Prisma `contains` + `mode: 'insensitive'`** | Simple, correct, fast enough for ~30 seed records |
| Pagination type | **Offset-based** (`skip`/`take`) | Simpler to combine with filters than cursor-based |
| Image strategy | **Placeholder URLs in seed** | Use `picsum.photos` or similar until real assets exist |
| Package figure storage | **Full rupees as `Int`** | e.g. `2500000` = ₹25 LPA; avoids Float rounding; display divides by `100_000` |

## Architecture Decisions

- **Next.js App Router** — Server Components for zero-bundle data fetching, Suspense/streaming, `loading.tsx` per segment
- **TailwindCSS v4** — Uses `@import "tailwindcss"` (no `tailwind.config.js`); all colors via CSS custom properties
- **Prisma v7** — Requires driver adapter for direct DB connection; see `prisma-upgrade-v7` skill for breaking changes
- **TanStack Query v5** — Client-side only; server components fetch directly; `useQuery` for search/filter/compare state
- **No auth in MVP** — All API routes are public read-only; mutation endpoints gated by `NODE_ENV` checks
- **Dark-only UI** — Academic-practical navy + amber theme; full token system in `ui-context.md`
- **`onDelete: Cascade`** — All child models (Course, Placement, Review) cascade-delete when parent College is deleted

## Open Questions

- **Database Connection**: The `DATABASE_URL` in `.env` (`postgres://...db.prisma.io:5432...`) is timing out or unreachable. Do we need to provision a new Prisma Postgres instance using the `prisma-postgres-setup` skill, or switch to a local PostgreSQL instance?

## Session Notes

- Confirmed data model: 4 tables — `College`, `Course`, `Placement`, `Review`
- `prisma/schema.prisma` and `prisma/seed.ts` are written and ready.
- Migration failed due to DB connection timeout. Waiting for valid `DATABASE_URL`.
