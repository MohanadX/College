# Progress Tracker

Update this file after every meaningful implementation change.

## Current Phase

**Assessment MVP complete** -> final documentation/submission handoff

## Current Goal

Prepare the completed project for submission by keeping the README, Loom talking
points, validation status, and project context up to date.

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
- [x] Added `GET /api/colleges` with Zod query validation, Prisma filtering, sorting, offset pagination, and featured-result support
- [x] Added homepage hero search with DB/API-backed featured colleges streamed behind `Suspense`
- [x] Added `/colleges` listing with debounced search, filters, URL state, numbered pagination, and infinite-scroll pagination mode
- [x] Added route loading/error states and card skeletons for dynamic data sections
- [x] Configured dark-only UI tokens in `app/globals.css` and updated the fixed navbar/app shell
- [x] Ran `npx tsc --noEmit` successfully after the Suspense split
- [x] Fixed "Connection terminated" error on `/api/colleges`: corrected `prisma/schema.prisma` generator output path (`../generated/prisma`), tuned pg Pool timeouts for Vercel Prisma Postgres (connectionTimeout 20 s, idleTimeout 10 s, max 5), added pool error listener, re-ran `prisma generate`
- [x] Implemented search input fetching using TanStack Query client-side hooks
- [x] Implemented search debounce caching to minimize API calls
- [x] Made `/colleges` explorer search input non-blocking by keeping keystrokes local, committing the query after a single debounce, and transitioning result/URL updates
- [x] Fixed React compiler ref-access warning by creating the debounced explorer search callback inside an effect instead of during render
- [x] Added a floating go-up button to the `/colleges` explorer that appears after scrolling down and smoothly returns users to the top
- [x] Configured React Query Devtools in `providers.tsx`
- [x] Resolved current issue queue: improved muted-text contrast, added stable college sort tie-breakers, aligned home search typing/error retry behavior with shared API contracts, switched server-side college fetches to trusted `SERVER_URL`, and treated empty numeric query params as absent
- [x] Ran `npx tsc --noEmit` successfully after resolving the current issue queue
- [x] Fixed `SERVER_URL=localhost:3000` handling by normalizing bare host values to `http://localhost:3000` before constructing server-side fetch URLs
- [x] Ran `npx tsc --noEmit` successfully after the `SERVER_URL` normalization fix
- [x] Resolved compare issue queue: moved compare-list persistence to localStorage via `useSyncExternalStore` and made the compare loading skeleton match the real table layout
- [x] Ran `npx tsc --noEmit` successfully after the compare fixes
- [x] Resolved compare follow-up issues: split retrieval retry errors from invalid selection cleanup, added focus styling to compare checkboxes, and corrected compare persistence tracking
- [x] Ran `npx tsc --noEmit` successfully after the compare follow-up fixes
- [x] Fixed compare matrix background refetch errors to keep cached comparison data visible with inline retry state
- [x] Ran `npx tsc --noEmit` successfully after the compare matrix refetch error fix
- [x] Tuned college detail tab list and hero badge colors to use the dark platform token palette
- [x] Ran `npx tsc --noEmit` successfully after the college detail color fix
- [x] Improved college detail inactive tab contrast with raised dark surfaces, brighter text, blue hover, and amber active state
- [x] Ran `npx tsc --noEmit` successfully after the tab contrast adjustment
- [x] Replaced the default Next.js README with a project-specific assessment README covering requirements, architecture, decisions, edge cases, tradeoffs, local setup, and Loom video outline
- [x] Ran `npx tsc --noEmit` successfully after the README/progress tracker update
- [x] Aligned tracker phase, current goal, and next steps with the completed assessment handoff; re-ran `npx tsc --noEmit` successfully

## In Progress

- [x] Browser smoke test the listing flow against the active local database
- [x] Browser smoke test the compare selection and table loading flow
- [x] Initialize shadcn/ui when `ui.shadcn.com` is reachable from the environment

## Next Up

1. **Submission** - add the live URL, GitHub repository URL, and Loom link to the assessment form
2. **Production follow-up** - add list virtualization, auth-backed saved items, real data ingestion, rate limiting, and observability if the MVP moves beyond assessment scope

## Resolved Decisions

| Question | Decision | Rationale |
|---|---|---|
| Database provider | **Prisma Postgres** (cloud) | Zero-config, integrates directly with Vercel; no local DB setup needed |
| `fees` column | **Single `Int` column** on `College` | MVP simplicity; revisit as `feesMin`/`feesMax` when range filters are needed |
| `topRecruiters` storage | **JSON string** on `Placement` | Not queryable but display-only for MVP; no join table overhead needed |
| Review authorship | **`authorName` plain string** | No auth in MVP scope; add `userId` FK when Clerk/NextAuth lands |
| Compare persistence | **Query-time join, localStorage state** | No `SavedComparison` table; selection persists locally across listing and compare views |
| Search approach | **Prisma `contains` + `mode: 'insensitive'`** | Simple, correct, fast enough for seed records |
| Pagination type | **Offset-based** (`skip`/`take`) | Simpler to combine with filters than cursor-based |
| Image strategy | **Placeholder URLs in seed** | Use `picsum.photos` or similar until real assets exist |
| Package figure storage | **Full rupees as `Int`** | e.g. `2500000` = Rs. 25 LPA; avoids Float rounding; display divides by `100_000` |
| Listing data loading | **Static shell + Suspense-wrapped dynamic sections** | Prevents homepage/listing shells from blocking on API data |

## Architecture Decisions

- **Next.js App Router** - Server Components for zero-bundle data fetching, Suspense/streaming, `loading.tsx` per segment
- **TailwindCSS v4** - Uses `@import "tailwindcss"` (no `tailwind.config.js`); all colors via CSS custom properties
- **Prisma v7** - Requires driver adapter for direct DB connection; see `prisma-upgrade-v7` skill for breaking changes
- **TanStack Query v5** - Client-side interactivity; server components fetch initial data through API routes
- **No auth in MVP** - All API routes are public read-only; mutation endpoints gated by `NODE_ENV` checks
- **Dark-only UI** - Academic-practical navy + amber theme; full token system in `ui-context.md`
- **`onDelete: Cascade`** - All child models (Course, Placement, Review) cascade-delete when parent College is deleted

## Open Questions

- **shadcn CLI**: `npx --yes shadcn@latest init -d` reached npm but timed out when fetching `https://ui.shadcn.com/init...`. Generated `components/ui/*` files are still blocked until that endpoint is reachable.
- **Browser verification**: A previous `next dev` process was already running on port 3000; smoke testing still needs to be completed against the active process/database.

## Session Notes

- Confirmed data model: 4 tables - `College`, `Course`, `Placement`, `Review`
- `prisma/schema.prisma` and `prisma/seed.ts` are written and ready.
- Feature 1 API and UI are implemented with Suspense boundaries separating static layout from dynamic college data.
