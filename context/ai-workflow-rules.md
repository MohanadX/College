# AI Workflow Rules

## Approach

Build this project incrementally using a prompt based workflow. The context files define what to build,
how to build it, and the current state of progress. Always implement against these specs — do not
infer or invent behavior that isn't defined here.

Before starting any substantial task:

1. Run `npx @tanstack/intent@latest list` from the workspace root to check for matching local skills
2. Read the relevant guide in `node_modules/next/dist/docs/` before writing Next.js-specific code
3. Read the relevant context files (`architecture.md`, `ui-context.md`, `code-standards.md`)
4. Update `progress-tracker.md` to reflect what you're working on

## Scoping Rules

- Work on one feature unit at a time (listing, detail page, or compare — not all at once)
- Prefer small, verifiable increments over large speculative changes
- Do not combine unrelated system boundaries in a single implementation step
- Complete database + API layer before building the UI layer for each feature

## Feature Build Order

Build each feature in this order within each unit:

1. **Prisma schema** — define or update models
2. **Migration** — `npx prisma migrate dev --name <description>`
3. **Seed data** — add realistic college records to `prisma/seed.ts`
4. **API route** — implement and test the endpoint (`/api/...`)
5. **Server Component page** — fetch data and render
6. **Client Components** — add interactivity (search, filters, compare selection)
7. **Loading + error states** — `loading.tsx`, `error.tsx`, Skeleton components
8. **Responsive pass** — verify mobile, tablet, desktop layouts

## When to Split Work

Split an implementation step if it combines:

- UI changes and database schema changes (do schema + API first)
- Multiple unrelated API routes
- Behavior not defined in the context files
- A file over 200 lines that mixes server and client concerns

If a change cannot be verified end to end quickly, the scope is too broad — split it.

## Handling Missing Requirements

- Do not invent product behavior not defined in the context files
- If a requirement is ambiguous, resolve it in the relevant context file before implementing
- If a requirement is missing, add it as an open question in `progress-tracker.md` before continuing
- For data model questions: check `architecture.md` first; if not covered, document the decision there

## Protected Files

Do not modify the following unless explicitly instructed:

- `components/ui/*` — generated shadcn/ui components; use `npx shadcn add <component>` to extend
- `prisma/migrations/*` — never hand-edit migration SQL; regenerate via `prisma migrate dev`
- `context/*.md` — update these to reflect reality, but do not change the structure or intent
- `.next/*` — build output, never touch

## Keeping Docs in Sync

Update the relevant context file whenever implementation changes:

- System architecture or folder structure → `architecture.md`
- Storage model or data model → `architecture.md`
- Code conventions or new patterns → `code-standards.md`
- UI tokens, components, or layout patterns → `ui-context.md`
- Feature scope additions or removals → `project-overview.md`
- Progress or decisions → `progress-tracker.md`

## Skills to Load for Common Tasks

| Task                            | Skill to Load                      |
| ------------------------------- | ---------------------------------- |
| Writing Prisma queries          | `prisma-client-api`                |
| Running Prisma CLI commands     | `prisma-cli`                       |
| Setting up Prisma + PostgreSQL  | `prisma-database-setup`            |
| Prisma Postgres (cloud DB)      | `prisma-postgres-setup`            |
| Deploying to Vercel             | `deploy-to-vercel`                 |
| Vercel CLI with token auth      | `vercel-cli-with-tokens`           |
| React component architecture    | `vercel-composition-patterns`      |
| React + Next.js performance     | `vercel-react-best-practices`      |
| Page transitions / animations   | `vercel-react-view-transitions`    |
| Reviewing UI for accessibility  | `web-design-guidelines`            |
| Zod input validation patterns   | `zod-validation` (custom)          |
| TanStack Query v5 data fetching | `tanstack-query-patterns` (custom) |
| shadcn/ui component setup       | `shadcn-ui-setup` (custom)         |
| Next.js 16 App Router APIs      | `nextjs16-app-router` (custom)     |

## Before Moving to the Next Feature Unit

1. The current unit works end to end within its defined scope
2. No invariant defined in `architecture.md` was violated
3. `progress-tracker.md` reflects the completed work and any decisions made
4. `npm run build` passes with zero TypeScript errors
5. The feature is tested on mobile (375px), tablet (768px), and desktop (1440px)

## Security Checklist (per API route)

- [ ] All query params validated with Zod before use
- [ ] No raw Prisma errors exposed to the client
- [ ] No `any` types in route handler arguments or return values
- [ ] SQL injection not possible (Prisma parameterized queries by default — verify no raw SQL)
- [ ] No sensitive environment variables logged or returned in responses

## Performance Checklist (per page)

- [ ] Data fetching happens in Server Components (not client-side on initial load)
- [ ] Images use `next/image` with explicit `width` and `height`
- [ ] Lists are paginated (default limit = 12)
- [ ] TanStack Query cache used for client-side refetches (no duplicate requests)
- [ ] Loading states present for all async sections
