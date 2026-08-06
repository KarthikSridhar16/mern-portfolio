# Changelog

All notable changes to this portfolio are documented here.

## [2.0.1] — 2026-06-14

### Fixes & refinements after review

#### Fixed
- **Loading screen leaks** — the typewriter role line ("Full Stack
  Developer") and the bottom strip (Based in India / Scroll / role) were
  visible during the warp loader. Both are now part of the paused hero
  reveal timeline (`#hero-role`, `#hero-strip`) so the loader screen shows
  only the starfield + progress bar.
- **Scroll-back-up background glitch** — scrolling up into the Skills
  section pushed the globe wireframe to opacity 1 (design value is 0.28),
  making it glare harshly over the content. `onEnterBack` now restores the
  correct opacities, all material tweens use `overwrite: 'auto'` to prevent
  stuck states from fast direction changes, and the globe's trigger ends at
  `bottom 30%` so it fades out before the Experience section fills the
  viewport.

#### Changed
- **Light theme redesigned** — replaced the washed-out cool-gray palette
  with a "warm studio" look: warm stone paper background (`#f4f2ed`), ink
  text, teal/emerald accents, amber-tinted secondary glows. The Three.js
  scene, loader, gradients, photo ring, auroras and all accent elements now
  resolve through theme variables (cyan family in dark, teal family in
  light) instead of hard-coded cyan classes.
- **Mobile About layout** — the profile photo now comes FIRST on mobile;
  as the content scrolls up, the photo fades, shrinks and slips away
  behind it (scrubbed ScrollTrigger, registered via `gsap.matchMedia`
  below the `lg` breakpoint only).
- Loader monogram / progress bar / percentage recolor per theme.

## [2.0.0] — 2026-06-14

### Major redesign — "Full Stack" release

#### Added
- **Dark / light theme system** — CSS variables keyed off `html[data-theme]`,
  toggle button in the navbar (sun/moon), persisted to `localStorage`
  (`ks-theme`), applied before first paint to avoid flashes. The Three.js
  scene recolors live on toggle (star/wireframe colors, fog, blending mode).
- **Profile photo** in About — gradient ring frame, ambient glow, floating
  "Open to opportunities" chip and mini code card (`src/assets/profile.jpg`).
- **Blue Yonder experience entry** — Technical Consultant — INT (current
  role): React application handling & building, automation, APIM,
  frontend/backend work. Tech tags added to all roles.
- **Mobile navigation menu** — hamburger + slide-down panel (previously the
  site had no nav on mobile).
- **Hero wow-factor**: letter-staggered name reveal, typewriter cycling
  roles (Full Stack Developer → React Specialist → …), aurora gradient
  orbs, blueprint grid overlay, magnetic CTA buttons.
- **Loader polish**: KS monogram, gradient progress bar, cycling status
  lines (Igniting thrusters → … → Arrival imminent), warp-exit flash.
- **Projects background elements**: blueprint grid, drifting aurora orbs,
  floating accent dots.
- **Animated stat counters** in About (years / projects / technologies).
- **Scroll pop-ins** (`.gs-reveal` + `ScrollTrigger.batch`) across all
  section headers and cards.
- `CHANGELOG.md` (this file).

#### Changed
- **Rebranded "MERN Stack Developer" → "Full Stack Developer"** across
  title tag, hero, badges, footer (Java + SQL databases included in skills
  narrative).
- **Projects section redesigned** as an asymmetric bento grid (4+2 / 3+3
  columns) with ghost index numbers, image gradient overlays, per-project
  accent hover colors and restyled Live/Code buttons.
- **About content rewritten** — scannable two-paragraph bio covering the
  full stack (React/Angular, Node/Express/Java, Mongo/MySQL/Oracle),
  highlight checklist, third stat added.
- **Contact section polished** — availability chip, dual CTAs
  (email + LinkedIn), labeled social circles.
- **Architecture refactor** — monolithic `App.jsx` (1,534 lines) split into
  `components/` (Navigation + 6 sections) and `data/portfolioData.js`
  (single source of truth for all content). All animation systems remain
  centralized in `App.jsx`.
- Footer year now computed (`new Date().getFullYear()`).

#### Fixed
- `.badge-tech` class was used but never defined — now styled (themed pill).
- Dead `#` Twitter link removed from contact.
- Spotlight-card and magnetic-button listeners now cleaned up on unmount.

## [1.0.0] — earlier

Initial single-file portfolio: warp-loader, starfield hero, 2×2 project
grid, about code-card, skills cards, experience timeline, contact.
