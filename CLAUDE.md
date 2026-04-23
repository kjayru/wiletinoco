# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio site for **Wile Tinoco** — a web infrastructure & support professional. Built with Angular 19 (standalone components), featuring GSAP animations, Three.js particle effects, and SSR via `@angular/ssr`.

## Commands

```bash
npm start           # Dev server at http://localhost:4200
npm run build       # Production build → dist/wiletinoco/
npm test            # Karma/Jasmine unit tests
npm run watch       # Dev build with watch mode
npm run serve:ssr:wiletinoco  # Run SSR server after build
```

## Architecture

**Single-page application** — no client-side router. All sections are rendered in sequence on one page; navigation uses `scrollIntoView()` with hash IDs (`#hero`, `#about`, `#experience`, `#services`, `#projects`, `#contact`).

**Standalone components only** — no NgModule anywhere. All components use the Angular 19 standalone API with explicit `imports` arrays.

**SSR / Prerender** — all routes use `RenderMode.Prerender` (`src/app/app.routes.server.ts`). Every component that touches the DOM must guard with `isPlatformBrowser()` before using `window`, `document`, Three.js, or GSAP ScrollTrigger.

### Component tree

```
AppComponent
├── NavbarComponent        — GSAP hamburger menu, scroll-spy active section
├── HeroComponent          — ParticlesBackgroundComponent (Three.js, 100k particles)
├── AboutComponent
├── ExperienceComponent
├── ServicesComponent
├── ProjectsComponent      — GSAP ScrollTrigger horizontal snap gallery
├── ContactComponent
└── FooterComponent
```

### Animation system

- **Section reveals** — shared utility at `src/assets/animations/section-animations.ts` exports `revealSection()`. Uses GSAP `fromTo()` triggered by `IntersectionObserver`. Apply to any new section by calling it inside `ngAfterViewInit`.
- **GSAP ScrollTrigger** — used in `ProjectsComponent` for the pinned horizontal scroll gallery.
- **Navbar** — GSAP `fromTo` / `to` timelines for hamburger open/close state.

### Styling

- **Bootstrap 5** grid and utilities (imported in `angular.json`, not `styles.scss`).
- **SCSS variables** in `src/assets/scss/_variables.scss` — always use these color/font variables, never hardcode values.
- **SCSS mixins** in `src/assets/scss/_mixins.scss`: `flex-center`, `fluid-type()`, `box-shadow()`.
- Component styles use `.scss` inline style language (set in `angular.json`).

### Color palette

| Variable | Value | Usage |
|---|---|---|
| `$color-primary` | `#349CCE` | Primary blue |
| `$color-primary-dark` | `#044F73` | Dark blue / text |
| `$color-secondary` | `#C6E1ED` | Light blue |
| `$color-background` | `#BDFCF5` | Cyan background |
| `$color-accent` | `#1AAAAD` | Teal accent |

### Fonts

- Headers: Ubuntu, Oxygen
- Body: Open Sans, Oxygen, Ubuntu, Cantarell
- Loaded via Google Fonts in `src/index.html`

## SSR Safety Rules

1. Wrap all `window` / `document` / DOM access inside `if (isPlatformBrowser(this.platformId))`.
2. Three.js renderer (`WebGLRenderer`) must only initialize in the browser.
3. GSAP `ScrollTrigger.create()` must only run in the browser.
4. `PLATFORM_ID` is injected via Angular DI — see `ParticlesBackgroundComponent` as the reference pattern.

## Key Files

| File | Purpose |
|---|---|
| `src/app/app.config.ts` | Client bootstrap — zone detection + hydration with event replay |
| `src/app/app.config.server.ts` | Server bootstrap config |
| `src/app/app.routes.server.ts` | SSR prerender mode for all routes |
| `src/server.ts` | Express server entry for SSR |
| `src/assets/animations/section-animations.ts` | Shared `revealSection()` GSAP helper |
| `src/assets/scss/_variables.scss` | Design tokens |
| `src/assets/scss/_mixins.scss` | Reusable SCSS mixins |

## Project Scope

This is a **static portfolio site** prerendered at build time. Scope is intentionally limited:

- No backend or API calls
- No authentication or user accounts
- No database
- No dynamic routing beyond the single prerendered route
- Content changes require a rebuild and redeploy
- Sections: Hero, About, Experience, Services, Projects, Contact, Footer
