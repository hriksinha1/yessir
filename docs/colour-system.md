# YES-SIR — Colour Design System

**Document type:** Production design-system specification  
**Brand:** YES-SIR  
**Product:** Men's massage, grooming and wellness booking platform  
**Repository:** `hriksinha1/yessir`  
**Status:** Baseline design tokens derived from the current project, with documented implementation standards  
**Primary theme:** Dark / charcoal with deep-yellow accent  
**Last reviewed:** 30 November 2026

---

## 1. Purpose and scope

This document defines the colour language for the YES-SIR website and its reusable interface components. It is intended to be the implementation source of truth for React components and CSS.

YES-SIR is positioned as a premium men's wellness experience, with professional male therapists, private massage booking and venue choices including at-home/hotel sessions and YesRoom where available. The visual system should convey:

- Professionalism and trust
- Privacy and discretion
- Calm, comfort and personal care
- Premium quality without visual excess
- Clear booking actions and accessible information

The system is deliberately **dark-first**. Deep yellow is the primary brand accent; it is not a second background colour for every component. Most page area remains near-black, charcoal or a readable neutral surface.

### What this system covers

- Brand and semantic colour tokens
- Page and section surfaces
- Text and icon colours
- Borders, dividers and focus states
- Buttons, links, cards, forms, navigation and badges
- Image overlays and photographic treatment
- State colours and accessibility rules
- CSS custom properties and React usage guidance

This document does not invent additional brand colours or claim that the values are official corporate brand guidelines. The core values below match the dark/gold palette currently implemented in the repository and are formalised here for consistent production use.

---

## 2. Existing project baseline

The reviewed project is a React 19 + Vite application using custom CSS and Lucide React. Its current global tokens in `src/index.css` are:

| Existing token | Current value |
|---|---|
| `--color-background` | `#090909` |
| `--color-background-secondary` | `#141414` |
| `--color-surface` | `#1c1c1c` |
| `--color-surface-hover` | `#25231d` |
| `--color-primary` | `#f2c230` |
| `--color-primary-hover` | `#d9a514` |
| `--color-primary-muted` | `#8b6a15` |
| `--color-text` | `#f5f2ea` |
| `--color-text-secondary` | `#a6a29a` |
| `--color-text-muted` | `#77736b` |
| `--color-border` | `#302d25` |
| `--color-footer` | `#070707` |

The current `src/App.css` already applies these values to the header, hero, trust strip, experience cards, booking cards, YesRoom options, therapist section, pricing, testimonials, privacy section, FAQ, final CTA and footer. This document consolidates those existing values and adds explicit semantic aliases, state colours and usage constraints.

Do not introduce a competing palette in individual components.

---

## 3. Brand palette

### 3.1 Core palette

| Token | Hex | Intended role | Guidance |
|---|---|---|---|
| `brand.gold` | `#F2C230` | Primary brand accent | Primary actions, key metrics, eyebrow labels, selected states and small emphasis |
| `brand.gold-hover` | `#D9A514` | Hover/pressed accent | Use for hover or pressed states on yellow controls |
| `brand.gold-muted` | `#8B6A15` | Muted gold | Selected borders, subdued accent surfaces and low-emphasis accents |
| `neutral.black` | `#090909` | Main page background | Default page canvas and major dark sections |
| `neutral.charcoal` | `#141414` | Secondary background | Alternating sections and supporting panels |
| `neutral.surface` | `#1C1C1C` | Raised surface | Cards, accordions, dropdowns and content panels |
| `neutral.surface-hover` | `#25231D` | Warm surface hover | Selected or hovered dark surfaces |
| `neutral.ivory` | `#F5F2EA` | Primary foreground | Headings and high-priority content |
| `neutral.warm-gray` | `#A6A29A` | Secondary foreground | Descriptions, metadata and supporting content |
| `neutral.muted-gray` | `#77736B` | Tertiary foreground | Low-priority metadata only |
| `neutral.border` | `#302D25` | Standard border | Cards, dividers, controls and section boundaries |
| `neutral.footer` | `#070707` | Footer canvas | Footer and deepest surface |

### 3.2 Accent discipline

Use `#F2C230` as a deliberate signal, not a decorative fill applied everywhere.

**Use the primary gold for:**

- Primary CTA backgrounds
- Brand mark and small logo details
- Section eyebrow labels
- Key price figures and metrics
- Rating stars
- Active navigation indicators
- Small trust icons
- Focus outlines
- Selected city or booking states

**Do not use primary gold for:**

- Large full-width section backgrounds
- Long paragraphs
- Large blocks of small text
- Every card border
- All icons regardless of importance
- Large overlays across massage photography
- Decorative gradients on every section

A useful visual target is for gold to occupy a small fraction of the visible interface. The page should read as dark and premium first, with gold used to direct attention.

---

## 4. Semantic colour tokens

Components should use semantic tokens rather than hard-coded palette values. This keeps future refinements centralised.

| Semantic token | Default value | Meaning |
|---|---|---|
| `--color-bg` | `#090909` | Main page canvas |
| `--color-bg-subtle` | `#141414` | Alternate section background |
| `--color-surface` | `#1C1C1C` | Default card/control surface |
| `--color-surface-raised` | `#202020` | Raised panel surface |
| `--color-surface-hover` | `#25231D` | Hover or selected dark surface |
| `--color-text-primary` | `#F5F2EA` | Main text |
| `--color-text-secondary` | `#A6A29A` | Secondary text |
| `--color-text-muted` | `#77736B` | Tertiary metadata |
| `--color-brand` | `#F2C230` | Main brand accent |
| `--color-brand-hover` | `#D9A514` | Hover/pressed brand accent |
| `--color-brand-subtle` | `#25231D` | Warm, restrained accent surface |
| `--color-border` | `#302D25` | Default border |
| `--color-border-strong` | `#6C5419` | Active/hover gold border |
| `--color-footer` | `#070707` | Footer background |
| `--color-overlay` | `rgba(0, 0, 0, 0.62)` | Scrim over photography |
| `--color-focus` | `#F2C230` | Keyboard focus indicator |

`--color-brand-subtle` is the existing warm hover-surface family. Do not turn it into a bright gold fill.

---

## 5. Surface hierarchy

A dark interface needs clear separation between adjacent surfaces. Do not put every section and card on the same black value.

### Surface levels

| Level | Token/value | Use |
|---|---|---|
| 0 — Canvas | `#090909` | Main sections, hero and image-led page areas |
| 1 — Section | `#141414` | Alternating content sections |
| 2 — Card | `#1C1C1C` | Experience cards, booking cards, review cards, FAQ rows |
| 3 — Raised | `#202020` | Popovers, selected panels or elevated nested elements |
| 4 — Hover | `#25231D` | Interactive hover/selected state with warm undertone |
| Footer | `#070707` | Footer separation from the page |

### Section application

| Page section | Recommended surface |
|---|---|
| Header | `#090909` |
| Hero | `#090909` |
| Trust indicators | `#141414` |
| Massage experiences | `#090909` |
| Booking process | `#141414` |
| At-home / YesRoom options | `#090909` |
| Therapist experience | `#141414` |
| City availability and pricing | `#090909` |
| Testimonials | `#141414` |
| Privacy and service standards | `#090909` |
| FAQ | `#141414` |
| Final CTA | `#090909` with `#1C1C1C` panel |
| Footer | `#070707` |

Alternation provides page rhythm. It should be subtle; avoid abrupt stripes that make the website feel like a dashboard.

---

## 6. Text and icon colour rules

### Text

- Primary headings: `#F5F2EA`
- Body copy: `#D8D4CA` or `#C7C2B8` where stronger contrast is needed
- Secondary descriptions: `#A6A29A`
- Tertiary metadata: `#77736B`
- Links and active text: `#F2C230`
- Text on a gold button: `#090909`

Do not use `#77736B` for normal-size body copy. It is reserved for low-emphasis metadata and should not carry important instructions.

### Icons

- Primary brand/action icon: `#F2C230`
- Normal icon: `#D8D4CA`
- Secondary icon: `#A6A29A`
- Disabled icon: muted neutral, paired with a disabled control state
- Icon on a gold button: `#090909`

Use Lucide icon strokes consistently. Icons should communicate a specific meaning; do not colour every decorative icon gold.

---

## 7. Component colour specifications

### 7.1 Header and navigation

- Header background: `#090909`
- Bottom border: `#302D25`
- Logo text: `#F5F2EA`
- Brand mark: `#F2C230` background with `#090909` foreground
- Navigation default: `#D8D4CA`
- Navigation hover/active: `#F2C230`
- Dropdown background: `#1C1C1C`
- Dropdown border: `#302D25`
- Dropdown hover: `#25231D`
- Dropdown hover text: `#F2C230`

Sticky/fixed behaviour does not change the colour system. If a translucent header is introduced, use a dark translucent surface with enough opacity to preserve legibility.

### 7.2 Primary button

- Background: `#F2C230`
- Text/icon: `#090909`
- Hover background: `#D9A514`
- Border: transparent
- Disabled: neutralised surface and text; do not imply the action is available

The primary button must have clear visual dominance without a strong glow or large gold shadow.

### 7.3 Secondary button

- Background: `#1C1C1C`
- Text: `#F5F2EA`
- Border: `#302D25`
- Hover background: `#25231D`
- Hover border: `#6C5419`
- Hover text: `#F2C230`

### 7.4 Text link

- Default: `#D8D4CA`
- Hover: `#F2C230`
- Underline: use when needed to make inline links recognisable, not necessarily for navigation

### 7.5 Experience cards

- Background: `#1C1C1C`
- Border: `#302D25`
- Heading: `#F5F2EA`
- Description: `#A6A29A`
- CTA/link: `#F2C230`
- Hover border: `#6C5419`
- Hover transform: restrained elevation; colour changes must remain subtle

Photographs must not receive a yellow tint simply because the card is a branded component.

### 7.6 Booking-step cards

- Section surface: `#141414`
- Card surface: `#1C1C1C`
- Step number: `#F2C230`
- Heading: `#F5F2EA`
- Description: `#A6A29A`
- Icon: `#F2C230`
- Border: `#302D25`

### 7.7 At-home and YesRoom image cards

Use an image overlay that is dark enough for white text but does not crush the photograph.

Suggested overlay:

```css
background:
  linear-gradient(
    0deg,
    rgba(9, 9, 9, 0.92) 0%,
    rgba(9, 9, 9, 0.48) 48%,
    rgba(9, 9, 9, 0.06) 100%
  );
```

- Eyebrow: `#F2C230`
- Heading: `#F5F2EA`
- Description: `#D8D4CA`
- CTA: `#F2C230`

Do not add a heavy gold colour overlay to massage photos.

### 7.8 Pricing and city selector

- City selector background: `#1C1C1C`
- Text: `#D8D4CA`
- Border: `#302D25`
- Active/hover background: `#25231D`
- Active/hover border: `#8B6A15`
- Active/hover text: `#F2C230`
- Price: `#F2C230`
- Price qualifier: `#A6A29A`

Prices must remain readable and must not depend on colour alone to communicate the active city.

### 7.9 Testimonials

- Section: `#141414`
- Card: `#1C1C1C`
- Border: `#302D25`
- Review body: `#D8D4CA`
- Customer name: `#F5F2EA`
- Source/location metadata: `#77736B`
- Stars: `#F2C230`

Do not use gold for the entire card or review paragraph.

### 7.10 Privacy and service standards

- Section background: `#090909`
- Cards: `#1C1C1C`
- Heading: `#F5F2EA`
- Body: `#A6A29A`
- Meaningful trust icon: `#F2C230`
- Border: `#302D25`

Trust content must be factual. Colour must not make an unverified safety claim appear certified.

### 7.11 FAQ accordion

- Section background: `#141414`
- Item background: `#1C1C1C`
- Item border: `#302D25`
- Question: `#F5F2EA`
- Answer: `#A6A29A`
- Chevron: `#F2C230`
- Expanded/hover state: subtle `#25231D` or border emphasis

Use a visible focus ring and keep the control readable when expanded.

### 7.12 WhatsApp action

A WhatsApp action may use the recognisable WhatsApp green only when the button is explicitly branded as a WhatsApp action. Do not use WhatsApp green as a second YES-SIR brand accent across unrelated controls.

The primary site CTA remains gold.

### 7.13 Footer

- Background: `#070707`
- Main text: `#F5F2EA`
- Links: `#A6A29A`
- Link hover: `#F2C230`
- Dividers: `#302D25`
- Brand mark: `#F2C230`

---

## 8. Status and feedback colours

The brand palette is not sufficient for all interaction states. Use semantic status colours only where they communicate meaning.

| State | Suggested colour | Use |
|---|---|---|
| Success | `#3FAE78` | Booking confirmation or successful form response |
| Warning | `#E6A23C` | Time-sensitive or cautionary message |
| Error | `#E06B64` | Validation failure or failed action |
| Information | `#78A9D6` | Informational message |
| Disabled | Neutral grey family | Unavailable control |

These are functional status colours, not additional brand accents. Keep them restrained, accessible and paired with text or icons. Do not use status colours merely as decoration.

For forms:
- Error border and text should be explicit.
- Success feedback should state what happened.
- Disabled state must not be confused with normal state.
- Focus state must remain visible.

---

## 9. Photography and image treatment

The site uses ten local massage photographs under:

`public/assets/massage/`

The current archive includes:

| Asset | Dimensions | Aspect ratio | Notes |
|---|---:|---:|---|
| `massage-01.png` | 687 × 1031 | 0.67 | Portrait |
| `massage-02.png` | 687 × 1031 | 0.67 | Portrait |
| `massage-03.png` | 1152 × 768 | 1.50 | Landscape |
| `massage-04.png` | 687 × 1031 | 0.67 | Portrait |
| `massage-05.png` | 1152 × 768 | 1.50 | Landscape |
| `massage-06.png` | 1152 × 768 | 1.50 | Landscape |
| `massage-07.png` | 1152 × 768 | 1.50 | Landscape |
| `massage-08.png` | 644 × 408 | 1.58 | Landscape |
| `massage-09.png` | 1152 × 768 | 1.50 | Landscape |
| `massage-10.png` | 1152 × 768 | 1.50 | Landscape |

The images vary from warm, brighter skin tones and linen to darker, low-key compositions. Do not force every photograph into the same colour grade.

### Image rules

- Preserve natural skin tones.
- Avoid global `filter: sepia()` or gold tinting.
- Use dark overlays only when text is placed over the image.
- Select `object-position` per image rather than globally.
- Use `object-fit: cover` for editorial card crops.
- Use `object-fit: contain` only where the whole subject/image must remain visible.
- Keep source imagery intact and use responsive derivatives only if quality is maintained.
- Avoid compressing HD assets into visibly soft images.

### Brand integration

The gold brand colour should appear in the surrounding interface—eyebrows, buttons, dividers and small details—not be artificially painted over massage photography.

---

## 10. Image overlays

Use a consistent overlay scale.

| Overlay token | Value | Usage |
|---|---|---|
| `--overlay-soft` | `rgba(9,9,9,.18)` | Subtle image darkening |
| `--overlay-medium` | `rgba(9,9,9,.42)` | Image-card text support |
| `--overlay-strong` | `rgba(9,9,9,.72)` | Text in lower image area |
| `--overlay-bottom` | Bottom-heavy gradient to `.92` | Full image card with bottom-aligned copy |

Avoid applying a strong overlay to the whole hero if the text is outside the image. Let the photograph retain its natural visual quality.

---

## 11. Gradients and glow

The existing hero uses a subtle gold radial glow. Retain the concept but do not overuse it.

Suggested hero glow:

```css
.hero {
  background:
    radial-gradient(
      circle at 78% 58%,
      rgba(242, 194, 48, 0.08),
      transparent 21%
    ),
    #090909;
}
```

Usage:
- Hero: one restrained warm glow.
- Primary CTA: no large gradient necessary.
- Cards: normally flat surfaces.
- Image sections: use image overlays, not decorative gradients.
- Footer: solid darkest background.

Do not use bright gold gradient bands or multiple glowing orbs throughout the page.

---

## 12. Accessibility and contrast

Dark interfaces are not automatically accessible. Verify all text and interactive states.

### Required rules

1. Normal body text must have sufficient contrast against its immediate surface.
2. Use ivory or light neutral text for important content.
3. Do not use muted metadata colour for required instructions.
4. Gold text should be used selectively and checked at its actual size and weight.
5. Gold buttons must use dark text.
6. Focus indicators must be visible on all dark surfaces.
7. Hover, selected, disabled and error states must be distinguishable without relying on colour alone.
8. Rating stars and decorative icons must not be the sole carrier of meaningful information.
9. Include text labels for success, warnings and errors.

### Focus style

```css
:focus-visible {
  outline: 3px solid #F2C230;
  outline-offset: 3px;
}
```

Do not remove native focus styling unless an equally visible replacement is supplied.

### Contrast verification

Before release, run WCAG contrast checks for:

- `#F5F2EA` on `#090909`
- `#A6A29A` on `#090909`
- `#A6A29A` on `#1C1C1C`
- `#77736B` on `#141414`
- `#F2C230` on `#090909`
- `#090909` on `#F2C230`
- `#D8D4CA` on `#1C1C1C`

If a combination fails, adjust the semantic token rather than patching one component.

Do not claim WCAG compliance until the actual combinations have been measured.

---

## 13. CSS custom properties

Use the following as the canonical starting point for `src/styles/tokens.css` or the existing global token file.

```css
:root {
  color-scheme: dark;

  /* Brand */
  --color-brand: #F2C230;
  --color-brand-hover: #D9A514;
  --color-brand-muted: #8B6A15;
  --color-brand-subtle: #25231D;

  /* Backgrounds */
  --color-bg: #090909;
  --color-bg-subtle: #141414;
  --color-surface: #1C1C1C;
  --color-surface-raised: #202020;
  --color-surface-hover: #25231D;
  --color-footer: #070707;

  /* Text */
  --color-text-primary: #F5F2EA;
  --color-text-secondary: #A6A29A;
  --color-text-muted: #77736B;
  --color-text-on-brand: #090909;

  /* Borders and focus */
  --color-border: #302D25;
  --color-border-strong: #6C5419;
  --color-focus: #F2C230;

  /* Feedback */
  --color-success: #3FAE78;
  --color-warning: #E6A23C;
  --color-error: #E06B64;
  --color-info: #78A9D6;

  /* Overlays */
  --overlay-soft: rgba(9, 9, 9, 0.18);
  --overlay-medium: rgba(9, 9, 9, 0.42);
  --overlay-strong: rgba(9, 9, 9, 0.72);
}
```

If the repository already uses `src/index.css`, the tokens may be kept there. Do not create duplicate root token declarations.

---

## 14. Implementation rules

- Use CSS variables for every repeated colour.
- Do not introduce new one-off hex values without adding a documented token.
- Components should use semantic variables, not raw brand palette values.
- Keep interactive states consistent across the whole site.
- Maintain contrast when a surface is nested inside another surface.
- Avoid changing photo colours to force brand consistency.
- Keep the black/charcoal hierarchy consistent across responsive breakpoints.
- Do not add a light theme unless explicitly required.
- Do not use bright gold as a large section background.
- Do not introduce green as a second primary brand colour.

### Recommended file ownership

- `src/styles/tokens.css`: canonical colour tokens
- `src/index.css` or `src/styles/global.css`: resets and global defaults
- Component CSS: semantic token usage only
- `docs/colour-system.md`: this specification

---

## 15. Colour QA checklist

Before release, confirm:

- [ ] Every section follows the dark-first surface hierarchy.
- [ ] Primary brand accent is consistently `#F2C230`.
- [ ] Hover accent is consistently `#D9A514`.
- [ ] Gold is not overused.
- [ ] Main text uses ivory/neutral white.
- [ ] Secondary text remains readable.
- [ ] Footer is visually distinct.
- [ ] Cards are separated from section backgrounds.
- [ ] Images retain natural skin tones.
- [ ] Image overlays preserve legibility without obscuring the subject.
- [ ] Focus states are visible.
- [ ] Disabled, hover, selected, success and error states are distinguishable.
- [ ] Contrast has been measured for important combinations.
- [ ] No obsolete green brand tokens remain in active components.
- [ ] No undocumented one-off colour values have spread through component CSS.

---

## 16. Change-control rule

When the palette needs to change, update the canonical tokens and this document first. Do not modify a dozen isolated component values.

The source of truth is the semantic token layer. Individual components should consume those tokens.

**Design principle:** YES-SIR should feel warm, private and premium—not neon, gaming-inspired or aggressively metallic. The deep-yellow accent is a focused brand signal against a quiet black and charcoal foundation.

## 17. Measured accessibility exception

`#77736B` has measured contrast of 3.90:1 on `#141414` and 3.61:1 on `#1C1C1C`, so it does not meet WCAG AA for readable text. Do not use `--color-text-muted` for normal, metadata or instructional text. Use `--color-text-secondary` (`#A6A29A`) for testimonial sources and any text users need to read.
