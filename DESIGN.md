# Design system

The visual language of the Sitecore Sofia User Group site: light, calm, gradient-led, with layered shadows. All tokens live in [`app/globals.css`](app/globals.css) (`@theme inline`). Components use tokens and Tailwind utilities, not raw hex values.

## Principles

- **People first.** Real community photos carry the site. Stock imagery and decoration come second.
- **Quiet UI, one loud accent.** Neutral ink and slate on white and tint, with Sitecore red used for the primary action and the logo.
- **No template tells.** No eyebrow pills above headings, no icon-in-a-circle feature grids, no repeating "pillar" rows. Small mono labels are allowed only as captions for data (for example `EVENTS`, `VENUE`).
- **Real content only.** Nothing is invented. Empty states say what is true (date to be announced) and point to the LinkedIn group.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `brand` | `#e42325` | Primary buttons, logo mark, accents |
| `brand-dark` | `#b81a1c` | Hover, links on white |
| `brand-tint` | `#fdecec` | Soft red backgrounds |
| `ink` | `#0a2540` | Headings, strong text |
| `slate` | `#425466` | Body text |
| `muted` | `#5b667a` | Secondary text (AA on white and tint) |
| `line` | `#e3e8ee` | Hairlines and borders |
| `tint` | `#f6f9fc` | Alternating section background |
| `violet` | `#5b4bb7` | Focus ring, secondary accent |
| `orange`, `teal`, `navy` | see CSS | Story-card accents |
| `flow-orange`, `flow-violet` | `#e8792f`, `#7a63d6` | Ribbon gradient (canvas needs concrete colours) |

Contrast: body and secondary text meet WCAG AA on white and on `tint`.

## Typography

- **Geist** for everything, **JetBrains Mono** for data captions, dates and code.
- Headings (`h1`, `h2`): weight 450, tracking `-0.03em`, line height 1.08, colour `ink`.
- Body: 17px, line height 1.6, colour `slate`.
- Fluid sizes use `clamp()` (hero up to 68px, section headings up to 64px).

## Shape and depth

- Radii: `ctl` 8px (controls), `card` 16px, `panel` 24px, pills are fully round.
- Shadows `1` (resting), `2` (raised cards), `3` (hero imagery, hover). Layered, blue-tinted, never pure black.
- The hero photo sits in a frosted red-tinted glass frame, tilted 1.5 degrees.

## Backgrounds

- `.hero-wash`: stacked radial gradients (red top-right, violet top-middle, orange top-left, soft violet bottom) over a white-to-tint fade. Used by the hero, About and inner page headers.
- `.rays-mask`: fades a canvas out at all four edges.

## The ribbon

`TwistRibbons` is a canvas of 1px lines laid along a cubic Bezier path. Each line swings across the ribbon width as it twists, which makes the crossings. Variants: `hero` (diagonal), `stories` (behind the carousel heading), `page` (inner headers, still frame via `animate={false}`).

Rules: pauses off-screen and in hidden tabs, draws one still frame for `prefers-reduced-motion`, caps pixel density at 2, uses fewer lines under 640px, drops to 30fps on low-power devices.

## Layout

- Page wrapper: `max-w-[1280px]` with `px-6`. Long-form text (blog) is capped at 960px for readability.
- Fixed header (64px) with a spacer, `scroll-padding-top: 80px` for anchors.
- Sections alternate white and `tint`/wash, with 96–112px vertical padding.

## Components

| Component | Notes |
| --- | --- |
| `Logo` | Inline SVG star mark plus live-text wordmark. The same mark is `app/icon.svg`. |
| `Header` | Fixed, blurred white, data-driven CTA (upcoming event vs LinkedIn), full-screen mobile menu with focus trap. |
| `Hero` | Headline, two buttons, glass-framed community photo, animated ribbon. |
| `StatsStrip` | Event count computed from data, other stats from `site-config.ts`. |
| `About` | Headline and intro at 75% width, then a four-photo mosaic and one plain sentence. |
| `UpcomingEvent` | Card when an event is dated in the future, otherwise a dark panel with the planned month and speaker call. |
| `StoryCarousel` | Filterable, keyboard and drag scrollable, whole card is the link. |
| `PageHeader` | Breadcrumb, h1, optional description and meta, still ribbon. |
| `Footer` | Three compact rows, gradient hairline on top. |

## Interaction and accessibility

- Skip link, visible focus ring (3px violet), focus trap in the mobile menu, Escape closes it.
- Carousel: arrow keys, buttons, drag, and a progress bar; links are real anchors.
- Motion respects `prefers-reduced-motion` (ribbon, smooth scroll, card hover).
- Analytics (GTM) loads only after cookie consent; Vercel Analytics is cookieless.

## Data-driven behaviour

- `getUpcomingEvent()` and `getPastEvents()` split events by date. Pages regenerate hourly (`revalidate = 3600`), so a passed event moves to the archive without a deploy.
- Add events in `app/data/events.ts`, gallery photos in `public/events/<slug>/gallery/`.
- Next event placeholder: `NEXT_EVENT_PLAN` in `app/data/site-config.ts`.

## SEO

Metadata and canonicals per page, JSON-LD for Organization, WebSite, Event, BlogPosting and BreadcrumbList, `sitemap.xml`, `robots.txt`, and `llms.txt` in `public/`.
