# UI Context

## Theme

Academic-practical dark theme. The design language is an authoritative, information-dense interface
for students making important decisions — like a premium research portal. Think dark navy surfaces,
crisp white typography, and a warm amber/gold accent that evokes academic prestige without feeling
old-fashioned. Clean, structured layouts with subtle depth through layered surfaces.

No light mode. Dark only.

## Colors

All components must use these CSS custom property tokens — no hardcoded hex values.

| Role                 | CSS Variable          | Value        | Notes                              |
| -------------------- | --------------------- | ------------ | ---------------------------------- |
| Page background      | `--bg-base`           | `#080C14`    | Deep navy-black                    |
| Surface (cards)      | `--bg-surface`        | `#0F1623`    | Slightly lifted layer              |
| Surface elevated     | `--bg-surface-raised` | `#16203A`    | Modals, dropdowns, hover states    |
| Primary text         | `--text-primary`      | `#F0F4FF`    | Near-white, slightly cool          |
| Secondary text       | `--text-secondary`    | `#A8B4CC`    | Labels, metadata                   |
| Muted text           | `--text-muted`        | `#5A6880`    | Placeholders, disabled states      |
| Primary accent       | `--accent-primary`    | `#E8A838`    | Amber/gold — CTAs, ratings, focus  |
| Accent warm hover    | `--accent-hover`      | `#F2BC5C`    | Lighter amber for hover states     |
| Accent secondary     | `--accent-secondary`  | `#3B82F6`    | Blue — links, tags, compare badges |
| Border default       | `--border-default`    | `#1E2D4A`    | Subtle card and panel borders      |
| Border focus         | `--border-focus`      | `#E8A838`    | Focus ring on inputs               |
| State error          | `--state-error`       | `#EF4444`    | Validation errors                  |
| State success        | `--state-success`     | `#22C55E`    | Positive confirmations             |
| State warning        | `--state-warning`     | `#F59E0B`    | Soft warnings                      |
| Rating fill          | `--rating-fill`       | `#E8A838`    | Star fill color                    |
| Gradient start       | `--grad-start`        | `#0F1E3A`    | Used in hero section gradients     |
| Gradient end         | `--grad-end`          | `#080C14`    | Fade to base                       |

## Typography

| Role         | Font              | Variable         | Usage                        |
| ------------ | ----------------- | ---------------- | ---------------------------- |
| UI / body    | Geist Sans        | `--font-sans`    | All body text, labels, UI    |
| Monospace    | Geist Mono        | `--font-mono`    | Stats, numbers, codes        |

Typography scale (Tailwind classes, using TailwindCSS v4):
- `text-xs` — Badges, metadata, fine print
- `text-sm` — Secondary body, form labels
- `text-base` — Primary body text
- `text-lg` — Card titles, section labels
- `text-xl` — Page subheadings
- `text-2xl` / `text-3xl` — Section headings
- `text-4xl` / `text-5xl` — Hero headline

## Border Radius

| Context                | Tailwind Class   | Value   |
| ---------------------- | ---------------- | ------- |
| Buttons / badges       | `rounded-md`     | 6px     |
| Cards / panels         | `rounded-xl`     | 12px    |
| Modals / sheets        | `rounded-2xl`    | 16px    |
| Avatar / circular      | `rounded-full`   | 9999px  |

## Component Library

shadcn/ui on top of TailwindCSS v4. Components live in `components/ui/`. Use the CLI to add:
```
npx shadcn@latest add <component>
```
Never hand-edit files under `components/ui/`.

Key components in use:
- `Button` — primary (amber fill), secondary (outline), ghost
- `Input` — search fields, filter inputs
- `Badge` — college type tag, discipline tags
- `Tabs` — College detail page sections
- `Card` — College listing cards
- `Separator` — Section dividers
- `Skeleton` — Loading states for all data-driven sections
- `Select` — Filter dropdowns (location, fees range, rating)
- `Tooltip` — Compare selection guidance
- `Progress` — Placement rate bar

## Layout Patterns

- **Homepage**: Full-width hero with centered search bar + tagline, then featured college grid (3 columns)
- **College Listing**: Left sidebar filters (desktop) / slide-over drawer (mobile) + right content area with college cards grid
- **College Card**: Horizontal card on mobile, vertical card on desktop with image, badges, key stats
- **College Detail**: Sticky header with name + key badges, then tabbed sections (Overview, Courses, Placements, Reviews)
- **Compare Page**: Sticky left column with college names/images, scrollable right columns of data rows
- **Navbar**: Fixed top bar, 64px height, logo left + navigation right, glassmorphism blur backdrop
- **Modals / Drawers**: Centered overlay with `backdrop-blur-md` backdrop

## Icons

Lucide React. Stroke-based only. Sizes:
- `h-4 w-4` — Inline text icons, badge icons
- `h-5 w-5` — Button icons, nav icons
- `h-6 w-6` — Section heading icons
- `h-8 w-8` — Feature icons on cards

Key icons used:
- `MapPin` — Location
- `Star` — Rating
- `IndianRupee` — Fees
- `GraduationCap` — Courses / education
- `TrendingUp` — Placements
- `MessageSquare` — Reviews
- `SlidersHorizontal` — Filters
- `Search` — Search bar
- `ArrowLeftRight` — Compare action
- `ChevronRight` — Navigation / breadcrumbs

## Motion & Interaction

- All hover transitions: `transition-all duration-200 ease-in-out`
- Card hover: subtle lift with `hover:-translate-y-0.5` + border color shift to `--border-focus`
- Loading states: Skeleton shimmer animation on all data-fetched sections
- Search: 300ms debounced input, instant URL param update with React Suspense streaming
- Compare bar: Sticky bottom tray that slides up when ≥ 2 colleges are selected
- Accordion / tab switches: fade + slide from below with `animate-in fade-in slide-in-from-bottom-2`

## Responsive Breakpoints

- `sm` (640px) — Single column layouts collapse
- `md` (768px) — Filter sidebar becomes a slide-over drawer
- `lg` (1024px) — Full desktop layout active
- `xl` (1280px) — Wider grid (4 columns on listing)

## Accessibility

- All interactive elements have visible focus rings using `--border-focus`
- Color contrast ratio ≥ 4.5:1 for all text/background pairs
- Semantic HTML: `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>` used throughout
- `aria-label` on all icon-only buttons
- Skip-to-content link at top of layout
