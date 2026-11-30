# YES-SIR — repository instructions for Copilot

Project: React 19 + Vite, plain CSS, Lucide icons, JavaScript (not TypeScript). Brand: "Elite Pampering for Men, by Men." Premium, discreet, calm.

## Always
- Read docs/colour-system.md and docs/typography-system.md before touching UI.
- Use CSS variables from src/index.css only. No raw hex or ad-hoc font sizes outside that file. Add a named token first if one is missing.
- Fonts: Lexend (display/headings/prices/metrics), Poppins (everything else). Documented weights only.
- Gold (#F2C230) is a small accent: CTAs, eyebrows, key figures, focus, active nav. Never a large fill, photo tint or overlay. Text on gold is #090909.
- Never use --color-text-muted for text people must read (fails AA on dark surfaces).
- Do not change copy, numbers, prices, links, review text or reviewer names. Never invent therapist names, ratings, certifications or claims.
- Animate only transform, opacity and clip-path. Respect prefers-reduced-motion (no Lenis, no preloader, no parallax/tilt/magnetic, final states).
- Import GSAP only from src/motion/gsap.js. Use useGSAP (not bare useEffect) for tweens. Create Lenis once in SmoothScroll, driven by the GSAP ticker, and destroy it on cleanup.
- Zustand v5: `import { create } from 'zustand'`, selector hooks, useShallow for multi-field selectors, no persist.
- Hidden "from" states only under html.motion-ok so content is never invisible without JS.
- Keep semantic HTML: one h1, h2 per section, h3 per card; real <button>/<a>; visible :focus-visible.
- Keep all interactive targets >= 44px and body text >= 14px.

## Never
- Add Tailwind, CSS-in-JS, framer-motion, three.js, Lottie, video, custom cursors, text marquees, or a third font.
- Copy code, assets or copy from osmo.supply, zentry.com or lusion.co; write effects from scratch.
- Guess a library API: check node_modules types first.

## Before finishing
Run `npm run lint && npm run build`; for UI changes also `npm run qa:diff`.
