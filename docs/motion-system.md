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
