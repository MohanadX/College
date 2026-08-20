# Architecture Context

## Stack

| Layer     | Technology                        | Role                                           |
| --------- | --------------------------------- | ---------------------------------------------- |
| Framework | Next.js 16 (App Router) + TypeScript | Full-stack React framework, SSR + API routes |
| UI        | TailwindCSS v4 + shadcn/ui        | Utility-first styling + accessible component primitives |
| Icons     | Lucide React                      | Consistent stroke-based icon set               |
| Database  | PostgreSQL + Prisma ORM v7 (pg adapter) | Relational data, type-safe queries             |
| HTTP/State| TanStack Query v5                 | Client-side server-state management, caching  |
| Fonts     | Geist Sans + Geist Mono (Next.js) | UI text and code/mono elements                 |
| Deployment| Vercel                            | Hosting, edge functions, preview deployments   |

## File Structure

```
app/
  layout.tsx              — Root layout, fonts, global metadata
  page.tsx                — Homepage: hero search + featured colleges
  colleges/
    page.tsx              — College listing + search + filter
    [slug]/
      page.tsx            — College detail page
  compare/
    page.tsx              — Side-by-side compare page
  api/
    colleges/
      route.ts            — GET /api/colleges (search + filter + paginate)
      [slug]/
        route.ts          — GET /api/colleges/[slug]
    compare/
      route.ts            — GET /api/compare?ids=a,b,c

components/
  ui/                     — shadcn/ui primitives (do not hand-edit)
  college-card.tsx        — Reusable card for listing
  search-bar.tsx          — Controlled search input
  filter-panel.tsx        — Location, fees, rating filters
  compare-table.tsx       — Side-by-side compare table
  college-tabs.tsx        — Tabs: Overview / Courses / Placements / Reviews
  navbar.tsx              — Top navigation bar
  footer.tsx              — Site footer

lib/
  db.ts                   — Singleton Prisma client
  utils.ts                — Shared helpers (cn, formatFees, etc.)

prisma/
  schema.prisma           — Data model
  seed.ts                 — Seed 30+ realistic colleges

context/                  — AI agent context files (this folder)
```

## System Boundaries

- `app/api/` — All data access. No Prisma imports allowed outside of API routes and `lib/db.ts`.
- `components/ui/` — Generated shadcn/ui components. Never hand-edit.
- `prisma/` — Schema and migrations. Only change via `prisma migrate dev`.
- `context/` — AI context files only. Never imported into app code.

## Storage Model

- **PostgreSQL (via Prisma)**: All college data — metadata, courses, placements, reviews.
  No blob storage needed for MVP (images via external URLs or placeholders).

## Auth and Access Model

- No authentication in MVP scope.
- All API routes are public read-only.
- Mutation endpoints (if needed for seeding) are protected by `NODE_ENV` checks.

## Data Model Overview

> **Status: Confirmed** — finalized 2026-08-20. See Data Model Decisions for all tradeoffs.

Entity map: `College` is the root. Everything else hangs off it.

```
College (root)
  ├── Course[]   — 1:many — degree programs offered
  ├── Placement  — 1:1   — aggregate placement stats
  └── Review[]   — 1:many — student reviews
```

```prisma
model College {
  id           String     @id @default(cuid())
  slug         String     @unique
  name         String
  location     String     // Human label: "Mumbai, Maharashtra"
  city         String
  state        String
  country      String     @default("India")
  type         String     // "public" | "private"
  fees         Int        // Single annual fees figure in INR (MVP — see tradeoffs)
  rating       Float      // Denormalized avg (0–5)
  reviewCount  Int        @default(0) // Denormalized; avoids COUNT(*) on listing
  established  Int?
  description  String
  imageUrl     String?
  website      String?
  courses      Course[]
  placement    Placement?
  reviews      Review[]
  createdAt    DateTime   @default(now())
  updatedAt    DateTime   @updatedAt

  @@index([state])
  @@index([type])
  @@index([rating])
  @@index([fees])
}

model Course {
  id          String  @id @default(cuid())
  collegeId   String
  name        String  // e.g. "B.Tech Computer Science"
  level       String  // "UG" | "PG" | "PhD" | "Diploma"
  duration    String  // e.g. "4 years"
  fees        Int     // Annual fees for this specific course in INR
  seats       Int?
  eligibility String?
  college     College @relation(fields: [collegeId], references: [id], onDelete: Cascade)

  @@index([collegeId])
}

model Placement {
  id              String  @id @default(cuid())
  collegeId       String  @unique
  avgPackage      Int     // Full rupees: 2500000 = ₹25 LPA (see tradeoffs)
  highestPackage  Int
  medianPackage   Int
  placementRate   Float   // Percentage 0–100
  year            Int     // Academic year this data represents
  topRecruiters   String  // JSON string: ["Google","Microsoft"] (MVP — see tradeoffs)
  college         College @relation(fields: [collegeId], references: [id], onDelete: Cascade)
}

model Review {
  id          String   @id @default(cuid())
  collegeId   String
  authorName  String   // Plain string — no auth in MVP (see tradeoffs)
  rating      Float    // 1–5
  title       String
  body        String
  batch       String?  // e.g. "2022–2026"
  createdAt   DateTime @default(now())
  college     College  @relation(fields: [collegeId], references: [id], onDelete: Cascade)

  @@index([collegeId])
}
```

## Data Model Decisions (MVP Tradeoffs)

| Decision | What was chosen | When to revisit |
|---|---|---|
| **Single `fees` column** | One `Int` on `College` | Loses per-course range accuracy. Add `feesMin`/`feesMax` when a fee-range filter or course-level compare is needed. |
| **`rating` + `reviewCount` denormalized** | Stored directly on `College` | Must stay in sync when reviews change. OK for seed-only MVP. Add recompute logic when review mutations are enabled. |
| **`topRecruiters` as JSON string** | `String` containing JSON array | Not queryable — can't filter "colleges where Google recruits". Extract to `Recruiter` join table when recruiter filtering is required. |
| **No `userId` on `Review`** | `authorName` is a plain string | Reviews can't be attributed to real users or moderated. Add `userId String?` FK when auth (Clerk/NextAuth) is introduced. |
| **Compare is query-time, not stored** | No `SavedComparison` table | Users can't bookmark comparisons. Add `Comparison` table if shareable compare URLs become a requirement. |
| **Packages stored as full rupees (`Int`)** | `2500000` = ₹25 LPA | Avoids Float rounding errors. Display layer divides by `100_000` to show LPA. |
| **`onDelete: Cascade` on all FK relations** | Children delete with parent | Ensures no orphaned rows if a college record is removed. |

## Invariants

1. API routes are the only place Prisma is called — never import `db` in React components.
2. `components/ui/` files are never hand-edited — use `npx shadcn add <component>` to add new ones.
3. All external inputs (query params, request bodies) are validated with Zod before use.
4. No college data is hardcoded in the frontend — all data comes from API routes.
5. `npm run build` must pass before any feature is considered complete.
6. `rating` and `reviewCount` on `College` must always reflect the actual `Review` table — update them whenever reviews change.
