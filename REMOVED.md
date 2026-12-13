# Removed Features, Files, Dependencies & Patterns

Per the Phase 1 Frontend Ground Rules, the following items have been permanently deleted and must never be reintroduced:

| Item / Pattern | Category | Reason / Replacement |
| :--- | :--- | :--- |
| `src/components/home/HeroBrandCard.tsx` | Component | Replaced by single-column Hero + wide framed `/img/site/hero-classroom.webp` below the hero |
| `src/components/home/PartnersMarquee.tsx` | Component | Replaced by static partner logo strips/grids (alumni logos static row, hiring partners static grid on `/jobs`) |
| `@keyframes marquee-rtl` / `.animate-marquee-rtl` | CSS Animation | All auto-scrolling and sliding logo tickers removed |
| Testimonials sections / `{{testimonial}}` | Content | Removed completely; no invented quotes or social proof blocks |
| `/admissions` route & links | Route | Permanently redirected to `/book-demo` in `next.config.ts` |
| `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei` | Dependencies | All 3D WebGL scenes and extruded graphics removed |
| `gsap`, `ScrollTrigger`, `lenis`, `framer-motion` (`useScroll`, `whileInView`) | Animation APIs | All scroll-triggered reveals, parallax, pinned scenes, counters, and word reveals removed |
| `IntersectionObserver` scroll reveals | Browser API | Everything renders visible immediately on load |
| `animate-pulse` status dots | CSS Utility | Replaced by static dots / crisp status badges |
| Fake form/login/verify behaviors | UI Logic | Forms route through `src/lib/submitLead.ts` (WhatsApp + mailto fallback in Phase 1); `/verify` shows setup notice; `/student` links to `{{lms_url}}` |
| Invented placeholder blog posts (3 dummy posts) | Data | Replaced by real posts crawled from `https://www.learnerstrack.com/sitemap.xml` |
| `public/screenshots/` & `.json` audit dumps in `/public` | Exposed Assets | Moved out of `/public` into git-ignored `/docs/audit/` and `/tooling/` |

## Automated Enforcement
Run `npm run check:removed` (also executed in `npm run verify:all` and `prebuild`) to fail immediately if any of these files, dependencies, or APIs reappear in `src/` or `package.json`.
