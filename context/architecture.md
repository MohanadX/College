# Architecture Context

## Stack

| Layer     | Technology                        | Role                                           |
| --------- | --------------------------------- | ---------------------------------------------- |
| Framework | Next.js 16 (App Router) + TypeScript | Full-stack React framework, SSR + API routes |
| UI        | TailwindCSS v4 + shadcn/ui        | Utility-first styling + accessible component primitives |
| Icons     | Lucide React                      | Consistent stroke-based icon set               |
| Database  | PostgreSQL + Prisma ORM v7        | Relational data, type-safe queries             |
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

```prisma
model College {
  id          String   @id @default(cuid())
  slug        String   @unique
  name        String
  location    String
  city        String
  state       String
  type        String   // "public" | "private"
  fees        Int      // annual fees in INR
  rating      Float    // 0–5
  imageUrl    String?
  description String
  established Int?
  website     String?
  courses     Course[]
  placements  Placement?
  reviews     Review[]
  createdAt   DateTime @default(now())
}

model Course {
  id         String  @id @default(cuid())
  collegeId  String
  name       String
  duration   String  // e.g. "4 years"
  fees       Int
  seats      Int?
  college    College @relation(fields: [collegeId], references: [id])
}

model Placement {
  id               String  @id @default(cuid())
  collegeId        String  @unique
  avgPackage       Int     // LPA in INR
  highestPackage   Int
  placementRate    Float   // percentage
  topRecruiters    String  // JSON array stored as string
  college          College @relation(fields: [collegeId], references: [id])
}

model Review {
  id          String   @id @default(cuid())
  collegeId   String
  author      String
  rating      Float
  comment     String
  date        DateTime @default(now())
  college     College  @relation(fields: [collegeId], references: [id])
}
```

## Invariants

1. API routes are the only place Prisma is called — never import `db` in React components.
2. `components/ui/` files are never hand-edited — use `npx shadcn add <component>` to add new ones.
3. All external inputs (query params, request bodies) are validated with Zod before use.
4. No college data is hardcoded in the frontend — all data comes from API routes.
5. `npm run build` must pass before any feature is considered complete.
