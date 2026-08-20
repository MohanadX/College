# Code Standards

## General

- Keep modules small and single-purpose — one concern per file
- Fix root causes, do not layer workarounds on broken abstractions
- Do not mix unrelated concerns in one component or API route
- Prefer explicit over clever — readable code beats concise code
- Co-locate types with the code that uses them; share only when truly shared

## TypeScript

- Strict mode is required throughout — `"strict": true` in `tsconfig.json`
- Avoid `any` — use explicit interfaces, `unknown`, or narrowly scoped generics
- Validate all external input (query params, request bodies) with **Zod** at system boundaries
- Use `z.infer<typeof schema>` to derive types from Zod schemas — never duplicate type definitions
- Prefer `type` over `interface` for object shapes unless extending is explicitly needed
- Never use `// @ts-ignore` — fix the underlying type issue instead

## Next.js (App Router — v16)

- Default to **Server Components** — add `"use client"` only when browser APIs or hooks are needed
- Do not fetch data in Client Components — pass data as props from Server Components
- Use `loading.tsx` and `Suspense` boundaries for all data-fetched sections
- Keep route handlers (`app/api/**/route.ts`) focused on a single responsibility
- API routes must return `NextResponse.json(...)` — never `Response` directly
- Use `generateMetadata` for per-page SEO (`title`, `description`, `openGraph`)
- Use Next.js `Image` component for all images — never raw `<img>` tags
- Prefer `searchParams` passed as props for URL-driven state (filters, pagination)

## TailwindCSS v4

- All colors, spacing, and radii must use the CSS custom property tokens defined in `ui-context.md`
- No hardcoded hex values in className strings — use CSS variables or Tailwind's `var()` via `[var(--token)]` syntax
- All interactive elements must have an explicit focus state using `focus-visible:ring-2`
- Dark theme is the only theme — do not add `dark:` prefixes

## API Routes

- Parse and validate all request inputs (query params, body) with Zod before any logic runs
- Never trust raw query strings — always sanitize and type-check
- Enforce ownership / authorization checks before any mutation (future — when auth is added)
- Return consistent response shapes:
  ```ts
  // Success
  { data: T, meta?: { total, page, limit } }
  // Error
  { error: string, details?: unknown }
  ```
- Use HTTP status codes correctly: 200, 201, 400, 404, 500
- Never expose Prisma errors or stack traces to the client — catch and map them

## Data and Storage

- All Prisma calls are in `app/api/` route handlers or `lib/db.ts` — never in React components
- Use the singleton Prisma client from `lib/db.ts` in every route — never instantiate `PrismaClient` elsewhere
- Pagination: use `skip` + `take` from Prisma; default `limit = 12`, max `limit = 50`
- Full-text search: use Prisma's `contains` + `mode: 'insensitive'` for MVP (PostgreSQL `ilike`)
- Never store large blobs in the database — use external image URLs

## Component Rules

- All UI primitives come from `components/ui/` (shadcn) — do not rebuild what's already there
- Custom components live in `components/` — always typed with explicit props interfaces
- Loading states are mandatory for all async data — use `<Skeleton>` from shadcn
- Error boundaries: wrap data-fetching sections with `<ErrorBoundary>` or `error.tsx`
- Never fetch data in event handlers — use TanStack Query `useQuery`/`useMutation` on the client
- Client components that need server data receive it as props from parent Server Components

## File Organization

- `app/` — Next.js routes (layouts, pages, loading, error, API routes)
- `components/ui/` — shadcn/ui generated primitives (never hand-edited)
- `components/` — Custom, reusable UI components for this project
- `lib/` — Shared utilities: `db.ts` (Prisma), `utils.ts` (helpers), `validations.ts` (Zod schemas)
- `prisma/` — Schema, migrations, seed script
- `context/` — AI agent context only; never imported into app code
- `public/` — Static assets (favicon, OG image)

## Naming Conventions

- Files: `kebab-case.tsx` for components, `kebab-case.ts` for utilities
- Components: `PascalCase` named exports (no default exports for components)
- API route functions: `GET`, `POST`, `PUT`, `DELETE` — matching HTTP verbs
- Zod schemas: `<Resource>Schema` (e.g., `CollegeQuerySchema`)
- Types: `<Resource>` (e.g., `College`, `Course`, `Placement`)
