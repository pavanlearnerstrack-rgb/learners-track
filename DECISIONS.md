# Phase 1B Architecture & Precedence Decisions (DECISIONS.md)

Replaces the earlier `REMOVED.md` lock. Under **PHASE 1B: ULTRA PREMIUM REDESIGN**, the visual system shifts to a dark midnight-blue glassmorphic aesthetic (`#040816`–`#0A1540`) paired with electric blue (`#2F6BFF`) and muted cyan (`#38CFEA`) light accents, crisp `"paper"` reading panels (`#F4F7FC`), subtle CSS/Motion/GSAP reveals, and dynamically imported WebGL 3D scenes.

---

## 1. Allowed & Reintroduced Capabilities (Phase 1B Overrides)
| Capability | Implementation Standard |
| :--- | :--- |
| **Gradients & Glassmorphism** | Ambient radial glows behind hero/headings (`8–15%` opacity), `1px` hairline glass borders (`rgba(255,255,255,0.10–0.14)`), `16–24px` backdrop blur with solid midnight opaque fallbacks, `white` to soft cyan text gradients. |
| **3D WebGL (`three`, `@react-three/fiber`)** | Client-only dynamic import (`ssr: false`) after first paint; max 1 active canvas per page; `dpr` capped at `1.5`; paused via `IntersectionObserver` & `visibilitychange`; light point/instanced geometry; WebP fallback poster on mobile `< 768px`, `prefers-reduced-motion`, `saveData`, and WebGL failure. |
| **Cinematic Motion (`motion`, `gsap`, `lenis`)** | Easing `cubic-bezier(0.22,1,0.36,1)`; subtle reveal (`700–900ms`, `translateY(24px)`, blur `6px -> 0`); Lenis smooth scroll disabled under reduced motion; GSAP `ScrollTrigger` restricted to the desktop pinned 6-track 3D showcase and MIU exit ladder draw. |
| **Animated Statistics** | Counts up once on viewport entry strictly for verified real numbers (`22`, `13`, `12`, `4.9/5`, `200+`, `85%`, `1 year`, `3`). |
| **Testimonials Section** | Architectural slot backed by `src/data/testimonials.ts`. Ships empty (`[]`), and renders **zero** DOM nodes until real, consented quotes are added (`TESTIMONIALS_NEEDED.md`). |

---

## 2. Permanently Banned Patterns (Enforced by `npm run check:removed`)
| Pattern / Item | Status |
| :--- | :--- |
| Sliding / auto-scrolling company logo marquees (`PartnersMarquee`, `@keyframes marquee-rtl`, `.animate-marquee-rtl`) | **Banned** — Logos stay static grids only. |
| `/admissions` route (`src/app/admissions/page.tsx`) | **Banned** — Permanent redirect `308` -> `/book-demo`. |
| Old `HeroBrandCard` code snippet / yellow coin graphic (`src/components/home/HeroBrandCard.tsx`, `Hero3DLogo.tsx`) | **Banned**. |
| `animate-pulse` utility dots / fake loading indicators | **Banned**. |
| Fake form/login/verification success states & invented telemetry | **Banned** — Forms submit cleanly via `src/lib/submitLead.ts`. |
