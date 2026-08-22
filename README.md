# Collegy - College Discovery Platform

Collegy is a full-stack MVP for the AI Software Engineer Internship assessment. I chose **Track A: College Discovery Platform** with a **Full Stack Engineer** focus, so the implementation covers frontend experience, backend APIs, database modeling, and deployment readiness rather than only static UI.

The product helps students search, inspect, and compare colleges from one cohesive interface. It is inspired by Careers360 and CollegeDunia, but intentionally scoped to a production-oriented MVP.

## Implemented Scope

The assignment asks candidates to choose 3-4 features and execute them well. This project implements three core features:

1. **College listing and search**
   - Search colleges by name, city, state, or location.
   - Filter by location, college type, fees, and minimum rating.
   - Sort by rating, fees low-to-high, fees high-to-low, or newest.
   - Supports both numbered pagination and infinite loading mode.
   - Each card shows college name, location, fees, rating, type, and placement signals.

2. **College detail page**
   - Route: `/college/[id]/[slug]`.
   - Shows overview, courses, placement stats, and reviews.
   - Uses tabs for a focused decision-making flow.
   - Handles stale slugs by redirecting to the canonical college URL.

3. **Compare colleges**
   - Users can select 2-3 colleges and compare them side by side.
   - Comparison includes location, type, fees, rating, placement rate, average package, reviews, and established year.
   - Selection is persisted in `localStorage` so users can move between listing/detail pages without losing their compare set.

Deferred assessment features: predictor tool, Q&A/discussion, authentication, saved colleges, and saved comparisons.

## Tech Stack

- **Framework:** Next.js 16 App Router
- **Language:** TypeScript
- **UI:** React 19, TailwindCSS v4, shadcn/ui primitives, Lucide icons
- **Client state:** TanStack Query v5
- **Backend:** Next.js route handlers
- **Database:** PostgreSQL with Prisma ORM v7 and the `pg` driver adapter
- **Deployment target:** Vercel

## Architecture Overview

The app uses the Next.js App Router as the full-stack boundary:

- `app/page.tsx` renders the landing page and featured colleges.
- `app/colleges/page.tsx` renders the searchable listing shell.
- `components/college-explorer.tsx` owns interactive search, filter, pagination, infinite loading, URL state, and compare actions.
- `app/college/[id]/[slug]/page.tsx` fetches detail data and enforces canonical slugs.
- `components/college-detail-client.tsx` renders the tabbed detail experience.
- `app/compare/page.tsx` and `components/compare-matrix.tsx` render the side-by-side comparison flow.
- `app/api/colleges/route.ts` is the list/search/filter API.
- `app/api/colleges/[id]/route.ts` is the detail API.
- `prisma/schema.prisma` defines the relational data model.

Data access is intentionally centralized. React components do not import Prisma directly; they call typed API helpers from `lib/colleges.ts`, and API routes talk to the database through `lib/db.ts`.

## Data Model

The database has four main entities:

- `College`: root entity with name, slug, location, type, fees, rating, review count, description, image, and website.
- `Course`: one-to-many child records for degree programs.
- `Placement`: one-to-one aggregate placement statistics.
- `Review`: one-to-many student review records.

Important modeling decisions:

- Fees are stored as integer rupee values to avoid floating-point rounding errors.
- Package values are also stored as full rupees and formatted as LPA only in the UI.
- `rating` and `reviewCount` are denormalized on `College` for fast listing reads.
- `topRecruiters` is stored as a JSON string for MVP simplicity and parsed safely in the detail API.
- Child records cascade delete with their parent college to avoid orphaned data.

## API Design

### `GET /api/colleges`

Supports:

- `q`
- `location`
- `type`
- `minFees`
- `maxFees`
- `minRating`
- `page`
- `limit`
- `sort`
- `ids`
- `featured`

All query input is validated with Zod in `lib/validations.ts`. Invalid query parameters return `400` with details instead of falling through to Prisma.

### `GET /api/colleges/[id]`

Returns one college with courses, placement, and recent reviews. It returns:

- `400` for invalid IDs.
- `404` for missing colleges.
- `500` for unexpected database failures.

## Frontend Decisions

- **TanStack Query** handles client-side server state, caching, retries, and loading states.
- **Debounced search** keeps typing responsive and reduces API calls.
- **URL-synced filters** make listing states shareable and refresh-safe.
- **Suspense/loading/error files** give every route a meaningful async state.
- **Skeletons mirror final layouts** so loading does not feel visually jarring.
- **Dark-only design system** keeps the product visually cohesive and information-dense.
- **Accessible focus states** are included for search inputs, pagination buttons, compare checkboxes, and route actions.

## Edge Cases Handled

- Empty numeric query params are treated as absent instead of failing validation.
- `minFees` must be less than or equal to `maxFees`.
- Compare selections are capped at three colleges.
- Duplicate compare IDs are normalized away.
- Invalid or stale compare IDs can be cleared from the compare page.
- Background compare refetch failures keep previously loaded comparison data visible and show an inline retry action.
- Detail pages redirect if the `slug` does not match the college record.
- Malformed recruiter JSON falls back to an empty list instead of crashing the detail page.
- Stable API sorting appends the unique `id` field to prevent pagination drift when rows share rating or fees.
- Server-side fetch origins are configured from trusted environment values rather than request headers.

## Tradeoffs

- **No virtualized list yet:** the listing page does not use TanStack Virtual or a similar virtualizer to remove offscreen DOM nodes. This is acceptable for the MVP dataset and keeps the code easier to review. In production, I would add virtualization once the page needs to render hundreds or thousands of cards in infinite mode.
- **Offset pagination:** easier to combine with filters and numbered pages, but less efficient than cursor pagination for very large datasets.
- **No authentication:** compare selection is local-only. A production version would add auth plus saved colleges/comparisons in the database.
- **Seeded/mock data:** data is realistic but not ingested from real college sources. Production would need ingestion, verification, freshness metadata, and source attribution.
- **Denormalized rating and review count:** improves listing performance, but requires recomputation logic when review mutations are introduced.
- **Single college-level fee:** simple filtering and comparison, but it hides course-level fee ranges. Production should add `feesMin`, `feesMax`, or course-specific compare views.
- **Recruiters stored as JSON string:** fine for display-only MVP, but not queryable. A production system should normalize recruiters into a table if filtering by recruiter matters.
- **Public read-only APIs:** simple and safe for an assessment MVP, but production would need rate limiting, auth for mutations, audit logs, and admin tooling.

## Running Locally

```bash
npm install
npx prisma generate
npx prisma migrate dev
npm run db:seed
npm run dev
```

Open `http://localhost:3000`.

Required environment variables:

```bash
DATABASE_URL="postgresql://..."
NEXT_PUBLIC_APP_URL="http://localhost:3000"
SERVER_URL="http://localhost:3000"
```

## Useful Scripts

```bash
npm run dev        # start the Next.js dev server
npm run build      # production build
npx tsc --noEmit   # type check
npm run db:seed    # seed realistic college data
npx prisma studio  # inspect database records
```

## Loom Video Outline

Use this structure for the required 5-10 minute Loom:

1. **Intro and scope**
   - Chosen role: Full Stack Engineer.
   - Chosen track: College Discovery Platform.
   - Implemented features: listing/search, detail page, compare colleges.

2. **Architecture**
   - Next.js App Router for pages and APIs.
   - Prisma/PostgreSQL as the source of truth.
   - API routes as the data boundary.
   - TanStack Query for interactive client-side fetching.

3. **Product walkthrough**
   - Homepage search and featured colleges.
   - Listing filters, sorting, pagination, and infinite mode.
   - Detail page tabs: overview, courses, placements, reviews.
   - Compare 2-3 colleges from listing/detail pages.

4. **Key decisions**
   - Why the project focused on three features instead of more shallow features.
   - Why search/filter data comes from APIs instead of hardcoded frontend arrays.
   - Why compare selection is stored in `localStorage` for MVP.
   - Why integer money values are formatted only at the UI layer.

5. **Edge cases**
   - Zod validation, invalid filters, empty numeric params.
   - Canonical slug redirects.
   - Invalid compare selections.
   - API loading/error/retry states.

6. **Tradeoffs and next steps**
   - No list virtualization yet because this is MVP scale.
   - No auth/saved items yet.
   - Offset pagination instead of cursor pagination.
   - Mock data instead of real ingestion.
   - Production next steps: virtualization, auth, saved comparisons, data ingestion, stronger observability, and rate limiting.
