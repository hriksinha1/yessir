# YES-SIR Motion System

## Baseline

Phase 0 establishes reduced-motion screenshots before motion implementation.

## Motion direction

- One calm, weighted focal sequence in the hero.
- Quiet section reveals driven by scroll.
- Purposeful state feedback for navigation, pricing and FAQs.
- No loops, marquees, custom cursors or heavy WebGL.

## Phase 1

- Extracted shared content data into `src/content/data.js`.
- Added `Picture` with explicit intrinsic dimensions and eager/lazy loading behavior.
- Extracted Header and Footer into `src/components/layout/`.
- Kept section markup and component-scoped CSS contracts unchanged.
- Preserved ten massage image paths and verified booking content.
- Added the motion shadow and easing tokens in `src/index.css`.
- Replaced testimonial star text with an accessible five-star image label.
- Replaced the therapist alt mismatch with a visible-content description.

## Baseline metrics

Lighthouse mobile baseline:

- Performance: 100
- Accessibility: 100
- Best Practices: 100
- SEO: 92
- Largest Contentful Paint: 0.5 s
- Cumulative Layout Shift: 0
- Total Blocking Time: 0 ms
- First Contentful Paint: 0.5 s

Fourteen reduced-motion baseline screenshots are stored in `qa/baseline/`.

## Phase 2

- Installed GSAP, GSAP React, Lenis and Zustand.
- Added a single GSAP/ScrollTrigger/SplitText/Flip/DrawSVG registration module.
- Added motion easing, duration, stagger, distance and trigger tokens.
- Added motion, UI and booking Zustand stores with selector usage.
- Added reduced-motion, fine-pointer and fonts-ready hooks.
- Added Lenis provider with GSAP ticker integration and StrictMode-safe cleanup.
- Removed native `scroll-behavior: smooth`.
- Added inline motion gating and a three-second failsafe.
- Added reusable `Reveal` and `SplitHeading` primitives.
- Reduced motion was verified as native scroll; normal motion was verified with `motion-ok`.
- Foundation smoke tests found no console errors, broken images or horizontal overflow.

## Phase 3

- Added a Sharp image optimization pipeline at `scripts/optimize-images.mjs`.
- Preserved all original PNG source imagery.
- Generated AVIF and WebP derivatives at 480, 768 and 1152px, capped at source width.
- Portrait and massage-08 assets use the 480px derivative only.
- Replaced raw hero and section images with a responsive `picture` primitive.
- Added hero AVIF preload with responsive source sizes.
- Replaced the duplicate final-CTA massage-10 usage with massage-08.
- Verified desktop and mobile renders at 1440×900 and 390×844.
- Lighthouse Phase 3: Performance 100, Accessibility 100, Best Practices 96, SEO 92.
- Lighthouse LCP 0.8s, CLS 0.041, TBT 0ms.

## Phase 4

- Made the header sticky and added a restrained scrolled translucent state.
- Added scroll-down hiding and scroll-up reveal with focus/menu safeguards.
- Added a 2px gold scroll-progress indicator.
- Converted desktop dropdown markup to a mounted, animated panel with outside/Escape/focusout closing.
- Added active-section gold navigation indicators.
- Converted the mobile navigation to a full-height fixed drawer below the header.
- Added Lenis stop/start while the mobile drawer is open.
- Added mobile focus trapping, first-link focus and menu-button focus return on Escape.
- Added first-load preloader behavior with session and hash guards, a 2.5-second failsafe and Lenis start/stop control.
- Verified preloader replay: first load completes and later loads remain hidden.
- Verified mobile drawer entry and Escape focus return.
- Verified no console errors, horizontal overflow or broken images at 14 viewports.

## Phase 5

- Added a one-pass GSAP hero master timeline behind the preloader completion state.
- Added fonts-ready SplitText masked line reveals for the hero H1.
- Added hero eyebrow, description, CTA and trust-item staggered entrances.
- Added the hero media clip-path curtain, inner image scale and badge pop.
- Added restrained hero scroll scrubbing and fine-pointer media movement.
- Added slow CSS availability-dot pulse and static warm hero glow with bounded drift.
- Added a count-up primitive with exact final-state reserves.
- Wired exact trust values: `1,50,000+`, `300+`, `10` and `8 AM–11 PM`.
- Verified exact counts and H1 accessible names in reduced and normal motion modes.
- Verified 14 viewports with no overflow or broken images.
- `npm run lint` and `npm run build` passed.

## Phase 6

- Added one-pass scroll reveals for massage, booking, venue, therapist, review and standards sections.
- Added card fade-rise stagger and pointer-fine 3D tilt with exact reset states.
- Added image hover scale and arrow feedback using existing CSS overflow and focus contracts.
- Added opposing curtain reveals for at-home and YesRoom cards.
- Added therapist image/profile-note reveals.
- Added testimonial and trust-standard once-only reveals.
- Added final CTA block reveal and image curtain.
- Corrected reveal completion states to `opacity: 1`, `y: 0` and `clipPath: inset(0)`.
- Full-scroll smoke tests passed in normal and reduced-motion modes.

## Phase 7

- Moved city selection into the Zustand booking store.
- Added GSAP Flip positioning for the active-city selector indicator.
- Added polite live-region updates and masked vertical price/city swaps.
- Added interruptible height-animated FAQ open and close behavior.
- Added FAQ chevron and hidden-state behavior in both motion modes.
- Added reusable pointer-fine magnetic label behavior for primary CTAs.
- Added primary button active scale and arrow travel feedback.
- Verified Mumbai selection, ₹1,599/hr price output and live-region markup.
- Verified FAQ open, close and hidden-height cleanup.
- Verified 14 responsive viewports with no overflow or broken images.

## Phase 8

- Added live reduced-motion switching and native-scroll cleanup.
- Added Lenis visibility ticker pause/resume and resize refresh handling.
- Added low-end-device motion class fallback.
- Added 14-viewport browser smoke automation and contrast verification.
- Fixed count-up ARIA roles and brand-link label behavior.
- Fixed mobile experience-card image aspect ratios.
- Added a valid `public/robots.txt`.
- Verified production browser smoke, 14 viewports and interaction states.
- Final production Lighthouse: Performance 100, Accessibility 100, Best Practices 100, SEO 100.
- Final Lighthouse LCP 0.4s, CLS 0.003, TBT 0ms.
