# College Discovery Platform

## Overview

A production-grade college discovery and decision-making platform built as an internship assessment MVP.
The platform helps prospective students search, explore, and compare colleges in one place — reducing
the friction of scattered information across multiple sites. Inspired by Careers360 and CollegeDunia,
but focused on execution quality over feature breadth.

Target users: High school graduates and undergraduate applicants researching colleges.

## Goals

1. **Discover** — Let users search and filter colleges by name, location, fees, and rating.
2. **Explore** — Give users a rich, detailed college page with overview, courses, placements, and reviews.
3. **Compare** — Let users place 2–3 colleges side-by-side across key decision metrics.

## MVP Feature Set (3 chosen features)

### Feature 1 — College Listing + Search

- Full-text searchable college cards with filters and pagination/infinite scroll
- Each card shows: name, location, fees, rating, type (public/private)

### Feature 2 — College Detail Page

- Per-college route: `/colleges/[slug]`
- Sections: Overview, Courses offered, Placement stats, Student reviews

### Feature 3 — Compare Colleges

- Route: `/compare?ids=a,b,c`
- Side-by-side table of fees, placements, ratings, location
- Support 2–3 colleges simultaneously

## Core User Flow

1. User lands on homepage — sees search bar + featured colleges
2. User searches or filters → College Listing page
3. User clicks a college → College Detail page
4. User selects "Compare" on 1–3 colleges → Compare page
5. User reviews side-by-side data and makes a decision

## Scope

### In Scope

- College Listing page with search, filters (location, fees, rating), and pagination
- College Detail page (`/colleges/[slug]`) with full sections
- Compare page for 2–3 colleges
- API routes backed by Prisma + PostgreSQL (using the pg driver adapter)
- Seed data (realistic mock colleges)
- Fully responsive UI with TailwindCSS

### Out of Scope

- User authentication / saved items (Feature 6 — deferred)
- Q&A / Discussion system (Feature 5 — deferred)
- Predictor tool (Feature 4 — deferred)
- Real data ingestion pipelines or scrapers
- Admin panel or CMS

## Success Criteria

1. A user can type a college name or location into search and see filtered results in < 300ms
2. A user can open any college's detail page and see all four sections (overview, courses, placements, reviews)
3. A user can compare 2 or 3 colleges and see a clear side-by-side breakdown
4. All data flows through API routes — no hardcoded frontend data
5. `npm run build` passes with zero TypeScript errors
6. The app is deployed and publicly accessible on Vercel
