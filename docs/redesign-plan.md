# Redesign plan: Stripe-style

Source of truth for the look: `design-preview/index.html` (approved). Font: Geist (via `next/font`).
Branch: `redesign/stripe-style`. Routes and content stay the same.

## Keep
- All routes, URLs, content, event data, blog loader, sitemap/robots, GTM and Vercel Analytics.
- Tailwind v4 (CSS-based config), `lucide-react`, `react-markdown`.

## Change
- Tokens (colour, radius, shadow, fonts) in `app/globals.css` `@theme`; components use tokens only.
- Components move to `.tsx` as they are restyled; legacy `.js` files are removed once replaced.
- New data helpers: `app/data/site-config.ts` (constants), `app/utils/events.ts` (upcoming event, computed stats).

## Order of work (one commit per step, reviewed component by component)
1. Tokens, fonts, base styles
2. Header (data-driven CTA), mobile menu
3. Footer, cookie card
4. Hero + `FlowLines`
5. Stats, About (bento)
6. Upcoming event card (data-driven, empty state)
7. `StoryCarousel` wired to events data
8. Past events list and filters
9. Past events pages, recap pages, Blog, Materials, Community
10. Accessibility, responsive and performance pass; `npm run build`

## Open items
- "Upcoming" is evaluated at build time; a redeploy (or ISR) is needed once an event date passes.
- GTM currently loads without consent; the cookie card step will address this.
