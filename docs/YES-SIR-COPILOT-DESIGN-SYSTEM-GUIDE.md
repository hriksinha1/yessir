# YES-SIR — GitHub Copilot Implementation Guide

**Purpose:** Implement the YES-SIR landing page using the two canonical design-system specifications in this repository.

**Authoritative specifications:**
- `docs/colour-design-system.md`
- `docs/typography-font-design-system.md`

**Repository:** `hriksinha1/yessir`  
**Stack:** React 19, Vite 8, JavaScript/JSX, custom CSS, Lucide React  
**Brand direction:** Dark charcoal, deep yellow, Lexend + Poppins  
**Product:** Premium men's massage, grooming and wellness booking platform

---

## 1. Objective and priority order

Build and maintain a coherent, production-ready visual system. The two design-system documents are the source of truth for colour and typography. The implementation guide translates those specifications into concrete repository tasks.

Priority order:

1. Read and follow both design-system documents completely.
2. Preserve verified YES-SIR product content, booking destinations and the ten local massage photographs.
3. Centralise colour and typography tokens.
4. Make all existing and future components consume those tokens.
5. Remove conflicting hard-coded design values.
6. Verify desktop, tablet and mobile rendering.
7. Run lint and production build; report actual results.

Do not replace either design system with a newly invented palette or type scale. Do not add another font family or a second brand accent unless the owner explicitly changes the design brief.

## 2. Mandatory pre-implementation audit

Before editing:

- Read both Markdown specifications from beginning to end.
- Inspect `package.json`, `index.html`, `src/main.jsx`, `src/index.css`, `src/App.jsx`, `src/App.css`, `vite.config.js` and the complete `public/` tree.
- Confirm the actual checked-out branch and working-tree state. Do not assume the local checkout matches GitHub or a Vercel preview.
- Identify existing colour variables, direct hex/rgb/rgba declarations, font declarations, font-size declarations, inline styles and any duplicated reset rules.
- Inspect all ten images in `public/assets/massage/` and preserve their correct paths, dimensions and crop choices.
- Identify the app-store links, WhatsApp link, city booking URLs, contact details, canonical URL, testimonials and business claims. Do not change verified destinations or facts merely for visual reasons.

Create or update `docs/DESIGN-SYSTEM-AUDIT.md` with the existing state, conflicts found and planned changes. Continue with implementation after writing it.

## 3. Canonical source-of-truth rules

### Colour

Follow `docs/colour-design-system.md` for:
- Core palette and semantic aliases.
- Dark surface hierarchy.
- Text, icon, border and focus colours.
- Buttons, links, dropdowns, cards, pricing, testimonials, FAQ and footer.
- Feedback/status colours.
- Photography overlays, gradients and glow.
- Accessibility and contrast checks.

The current palette includes:

| Role | Value |
|---|---|
| Main canvas | `#090909` |
| Secondary section | `#141414` |
| Card surface | `#1C1C1C` |
| Raised surface | `#202020` |
| Hover surface | `#25231D` |
| Brand gold | `#F2C230` |
| Gold hover | `#D9A514` |
| Muted gold | `#8B6A15` |
| Primary text | `#F5F2EA` |
| Secondary text | `#A6A29A` |
| Muted text | `#77736B` |
| Border | `#302D25` |
| Footer | `#070707` |

Use semantic tokens rather than inserting these literal values into every component. Keep gold restrained; it is a directional accent, not a page background. Keep the page dark-first.

### Typography

Follow `docs/typography-font-design-system.md` for:
- Lexend as the display/heading family.
- Poppins as the body/interface family.
- Approved weights and loading rules.
- Responsive scales, line heights, letter spacing and component-specific use.
- Readability and breakpoint QA.

Do not introduce a third typeface. Do not invent local font files. Keep font loading to required weights and use robust fallback stacks.

## 4. Token implementation

Prefer one canonical token layer. If the current project is still small, keep the tokens in `src/index.css`; if creating `src/styles/tokens.css`, import it once from `src/main.jsx` or `src/index.css`. Do not define competing `:root` palettes in multiple files.

Use the semantic CSS variables documented in the colour spec, including aliases such as:

```css
:root {
  color-scheme: dark;
  --color-bg: #090909;
  --color-bg-subtle: #141414;
  --color-surface: #1C1C1C;
  --color-surface-raised: #202020;
  --color-surface-hover: #25231D;
  --color-footer: #070707;
  --color-text-primary: #F5F2EA;
  --color-text-secondary: #A6A29A;
  --color-text-muted: #77736B;
  --color-brand: #F2C230;
  --color-brand-hover: #D9A514;
  --color-brand-muted: #8B6A15;
  --color-brand-subtle: #25231D;
  --color-border: #302D25;
  --color-border-strong: #6C5419;
  --color-focus: #F2C230;
  --color-success: #3FAE78;
  --color-warning: #E6A23C;
  --color-error: #E06B64;
  --color-info: #78A9D6;
  --overlay-soft: rgba(9, 9, 9, 0.18);
  --overlay-medium: rgba(9, 9, 9, 0.42);
  --overlay-strong: rgba(9, 9, 9, 0.72);
}
```

If an equivalent token already exists, consolidate rather than duplicate it. Keep a documented mapping if legacy variable names must remain temporarily for compatibility.

Add typography tokens from the typography spec in the same canonical manner. In particular use its `--font-display`, `--font-body`, `--text-*`, `--weight-*`, `--leading-*` and `--tracking-*` tokens.

## 5. Font loading and base element rules

The repository currently loads Lexend and Poppins from Google Fonts in `index.html`. Preserve this approach unless there is a verified reason to self-host. Request only the weights used by the type system and keep `display=swap` and appropriate preconnect hints.

Set global defaults consistently:

- Body and normal UI copy: Poppins.
- `h1` through `h5` and display metrics: Lexend, according to semantic component role.
- Use unitless line-height tokens.
- Use font-size tokens, not isolated arbitrary sizes.
- Keep fallback stacks readable when the font provider is unavailable.

Do not use a global `h1,h2,h3` rule to force Lexend where a component specification explicitly calls for Poppins, such as certain interface headings. Use semantic utility or component classes as needed.

## 6. Component application matrix

Apply the documented design rules consistently to these current website areas:

| Existing component/section | Colour implementation | Typography implementation |
|---|---|---|
| Header / nav / dropdowns | Canvas, neutral text, gold active state, dark dropdown | Poppins 500, mobile links 14–16px |
| Brand wordmark | Ivory text, gold mark | Lexend 700, 17–20px desktop |
| Hero | Main canvas, restrained warm glow, ivory text, gold CTA | Lexend 700 display/H1; Poppins 14–18px supporting copy |
| Trust strip | Secondary surface, neutral separators, gold metrics | Lexend 700 metrics; Poppins readable labels |
| Massage experience cards | Dark card surface, neutral border, restrained hover | Lexend 600 titles 20–24px; Poppins descriptions 13–14px |
| Booking step cards | Secondary section, dark cards, gold number/icon | Lexend 600 title 20–22px; Poppins 14px body |
| At-home / YesRoom image cards | Natural photography with bottom-heavy dark overlay; no artificial gold tint | Ivory Lexend heading; readable Poppins supporting text |
| Therapist experience | Dark/secondary surface, understated gold details | Lexend section title; Poppins feature list |
| City selector and pricing | Dark selected state, gold price, visible border/focus | Poppins city 14–16px; Lexend price 32–40px; readable qualifier |
| Testimonials | Secondary background, dark cards, gold stars | Poppins review 14px, name 13px, metadata 12px |
| Privacy and service standards | Dark cards, semantic trust icon accent | Poppins or Lexend titles 15–18px; body 13–14px |
| FAQ | Secondary section, dark item, gold chevron | Poppins question 14–16px; answer 14px |
| Final CTA | Dark panel and controlled gold action | Lexend heading; Poppins 14–16px body |
| Footer | Deepest canvas, muted links, gold hover | Poppins 12–14px; do not make essential links tiny |

When a component has a more specific token in either source document, that specific rule takes precedence over this summary table.

## 7. Required CSS refactor

Audit `src/App.css` for one-off values and migrate them to tokens:

- Replace repeated hex colours with semantic variables.
- Replace repeated font family declarations with the family tokens.
- Replace arbitrary font sizes with the typography scale or documented component-specific values.
- Standardise weights, line heights and tracking.
- Keep the original intended layout and responsive grid logic unless it conflicts with current product usability.
- Keep image crop values intentionally component-specific; do not apply one global `object-position` to all massage images.
- Keep status colours separate from brand colours.
- Keep WhatsApp green limited to the WhatsApp action itself, as allowed by the colour spec.

Avoid a destructive CSS rewrite. Refactor in coherent groups and verify that visual geometry has not regressed.

## 8. Colour accessibility and contrast verification

Use the colour specification's required combinations as a minimum test set:

- `#F5F2EA` on `#090909`
- `#A6A29A` on `#090909`
- `#A6A29A` on `#1C1C1C`
- `#77736B` on `#141414`
- `#F2C230` on `#090909`
- `#090909` on `#F2C230`
- `#D8D4CA` on `#1C1C1C`

Measure contrast; do not claim compliance without checking the actual rendered combinations. Important instructions, pricing qualifiers and body content must not use tertiary muted text. Ensure the yellow button uses near-black text. Focus indicators must be visible on dark surfaces.

If a combination fails, update the semantic token and the design-system document, then recheck all affected components.

## 9. Typography accessibility and responsive checks

Ensure:
- One semantic page-level H1.
- Logical H2/H3 hierarchy.
- Text is not made a heading solely for visual styling.
- Body copy is generally 14–16px or larger for essential content.
- FAQ, pricing qualifiers and footer navigation remain readable.
- Long titles wrap naturally.
- Prices and units do not break awkwardly.
- Text remains functional at 200% zoom.
- Font fallback does not cause clipping or overlap.

At minimum inspect the typography at:

`320, 360, 375, 390, 414, 430, 768, 820, 1024, 1280, 1366, 1440, 1600, 1920` CSS pixels wide.

Use the exact responsive rules in the typography spec and verify actual copy, not only placeholder strings.

## 10. Massage photography treatment

The ten existing images live in `public/assets/massage/` and are part of the live product identity. Preserve them and their aspect ratios.

The colour spec explicitly says:
- Preserve natural skin tones.
- Do not use global sepia or gold tint filters.
- Use a dark overlay only when text is placed over the photo.
- Configure object-position per image.
- Use cover for editorial card crops and contain only where the full image must remain visible.
- Do not visibly soften HD assets with excessive compression.

Do not change photo content or infer identities or qualifications. Image styling is part of the visual system, not a reason to recolour people.

## 11. Design-system change control

When a visual requirement changes:

1. Identify whether the rule belongs to colour, typography or component layout.
2. Update the canonical token and relevant Markdown specification first.
3. Update all component usage consistently.
4. Search for old values and duplicate rules.
5. Recheck affected breakpoints and states.
6. Record changes in `docs/DESIGN-SYSTEM-AUDIT.md`.

Do not introduce new palette colours or font sizes as isolated patches. If a genuinely new semantic role is needed, add it to the relevant spec with rationale before using it.

## 12. Visual regression and quality assurance

Run the website and capture real browser screenshots at:

- 1440 × 900
- 1366 × 768
- 1024 × 768
- 768 × 1024
- 390 × 844
- 375 × 812

Inspect:
- Hero title, description and CTA hierarchy.
- Navigation and dropdown readability.
- Trust metrics.
- Massage photography and crops.
- Experience cards.
- Booking process.
- YesRoom cards.
- Therapist section.
- City selectors and prices.
- Review cards.
- Privacy standards.
- FAQ.
- Final CTA and footer.

Check default, hover, focus, selected, disabled, success, warning and error states where those states exist. Fix visible contrast, spacing, crop, typography or overflow defects. Do not state that the page is pixel-perfect unless screenshots have actually been inspected and compared.

## 13. Build validation and final report

Run the repository scripts:

```bash
npm run lint
npm run build
```

Fix errors introduced by the changes. Report warnings separately if they are pre-existing or unrelated. Do not claim commands passed unless they ran successfully.

Final report must list:
- Files changed.
- Tokens created or consolidated.
- Components migrated to semantic colours.
- Components migrated to typography tokens.
- Font weights loaded.
- Contrast combinations measured and their results.
- Responsive viewports inspected.
- Visual issues corrected.
- Lint result.
- Production build result.
- Any documented exceptions or unresolved defects.

**Non-negotiable:** Both `docs/colour-design-system.md` and `docs/typography-font-design-system.md` are the implementation authority. Follow them fully. Do not invent a competing visual system, do not add arbitrary values without documenting them, and do not stop after a plan—implement, validate and report.
