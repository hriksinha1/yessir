# YES-SIR — Typography & Font Design System

**Document type:** Production typography specification  
**Brand:** YES-SIR  
**Product:** Men's massage, grooming and wellness booking platform  
**Repository:** `hriksinha1/yessir`  
**Primary font:** Lexend  
**Secondary font:** Poppins  
**Last reviewed:** 30 November 2026

---

## 1. Purpose and scope

This document defines the complete typography system for the YES-SIR website. It converts the current repository's Lexend/Poppins font choices into a repeatable production specification.

Typography must support the brand's positioning:

**Elite Pampering for Men, by Men.**

The intended experience is premium, professional, discreet, calm and easy to navigate. Typography should feel confident and editorial without becoming loud, overly condensed or difficult to read.

This specification covers:

- Font families and their roles
- Font loading and fallback strategy
- Type scale and responsive sizing
- Weights, line heights and letter spacing
- Heading hierarchy
- Body copy and supporting text
- Navigation, buttons, labels, prices, cards and testimonials
- Form and FAQ typography
- Accessibility and responsive rules
- CSS variables and reusable implementation guidance

---

## 2. Current project baseline

The reviewed repository already loads Lexend and Poppins from Google Fonts in `index.html`.

Current font request:

```html
<link
  href="https://fonts.googleapis.com/css2?family=Lexend:wght@500;600;700&family=Poppins:wght@400;500;600&display=swap"
  rel="stylesheet"
/>
```

Current global rules:

```css
:root {
  font-family: 'Poppins', sans-serif;
}

h1, h2, h3 {
  font-family: 'Lexend', sans-serif;
}
```

The current component CSS uses Lexend for the wordmark, hero heading, metrics and selected display headings. Poppins is used for navigation, body content, FAQ text and many controls.

The current project does not need a third typeface. Keep Lexend and Poppins as the core system unless the design direction is explicitly revised.

---

## 3. Font roles

### 3.1 Primary display and heading font — Lexend

**Role:** Brand voice, hierarchy and visual identity.

Use Lexend for:

- Hero H1
- Section H2 headings
- Card headings
- Pricing figures
- Trust metrics
- Step numbers
- Important numeric values
- Brand wordmark
- High-priority headline-level messages

Why it fits this interface:
- Geometric and contemporary appearance
- Clear letterforms at large sizes
- Confident headline presence
- Works well in a premium digital service context

Use Lexend to create hierarchy. Do not apply it indiscriminately to every paragraph or metadata label.

### 3.2 Secondary body and interface font — Poppins

**Role:** Readability, service information and interface utility.

Use Poppins for:

- Navigation
- Body paragraphs
- Service descriptions
- Booking details
- Pricing qualifiers
- Buttons
- Testimonials
- FAQ questions and answers
- Form labels and inputs
- Footer links
- Small metadata

Why it fits:
- Familiar geometric sans-serif character
- Good interface readability when sized appropriately
- Distinct from Lexend while remaining visually compatible

Poppins should carry most of the site's explanatory content.

---

## 4. Font loading strategy

### 4.1 Google Fonts

The current repository uses Google Fonts with `display=swap`.

Recommended request:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />

<link
  href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

Load only weights actually used by the interface.

Recommended initial weights:

| Family | Weight | Intended use |
|---|---:|---|
| Lexend | 400 | Rare supporting display text, if needed |
| Lexend | 500 | Medium display or navigation emphasis |
| Lexend | 600 | Card and section headings |
| Lexend | 700 | Hero and major section headings |
| Poppins | 400 | Normal body text |
| Poppins | 500 | Navigation, labels and controls |
| Poppins | 600 | Buttons, question labels and emphasis |
| Poppins | 700 | Rare strong interface emphasis |

Avoid loading every possible font weight.

### 4.2 Font fallback

Use robust fallbacks.

```css
--font-display: "Lexend", "Arial", sans-serif;
--font-body: "Poppins", "Arial", sans-serif;
```

The site must remain readable if Google Fonts fail or are blocked.

### 4.3 Optional self-hosting

For production, self-hosting WOFF2 font files may be considered where licensing and distribution requirements are satisfied.

If self-hosting:
- Use WOFF2.
- Use only the required weights.
- Define correct `font-display`.
- Preload only the critical font file(s).
- Avoid preloading every family and weight.
- Ensure font files are committed and paths work on Vercel.

Do not expose or distribute font files without the appropriate licence.

---

## 5. Type scale

Use a consistent type scale with responsive sizing.

The values below are recommended implementation tokens, not measurements copied from the current design.

### 5.1 Display and heading scale

| Token | Desktop | Tablet | Mobile | Family | Weight |
|---|---:|---:|---:|---|---:|
| `--font-display-xl` | 76px | 64px | 48px | Lexend | 700 |
| `--font-h1` | 64px | 54px | 42px | Lexend | 700 |
| `--font-h2` | 52px | 44px | 34px | Lexend | 600–700 |
| `--font-h3` | 28px | 25px | 22px | Lexend | 600 |
| `--font-h4` | 22px | 20px | 18px | Lexend | 600 |
| `--font-h5` | 18px | 17px | 16px | Lexend | 600 |

The hero heading can use the display-xl token. Do not force it to 76px when the viewport or text length makes that impractical.

### 5.2 Body and interface scale

| Token | Size | Recommended line-height | Family | Weight |
|---|---:|---:|---|---:|
| `--font-body-lg` | 18px | 1.65 | Poppins | 400 |
| `--font-body` | 16px | 1.65 | Poppins | 400 |
| `--font-body-sm` | 14px | 1.60 | Poppins | 400 |
| `--font-label` | 13px | 1.45 | Poppins | 500 |
| `--font-control` | 14px | 1.40 | Poppins | 500–600 |
| `--font-caption` | 12px | 1.45 | Poppins | 400–500 |
| `--font-micro` | 11px | 1.40 | Poppins | 500 |

Use 14–16px for the normal mobile body text. Avoid repeating the 9–11px body sizes used by parts of the earlier compressed landing page. Small text is appropriate for metadata, not for essential product information.

---

## 6. Responsive type tokens

Use `clamp()` to scale key headings smoothly between breakpoints.

Recommended CSS:

```css
:root {
  --font-display-xl: clamp(3rem, 5.2vw, 4.75rem);
  --font-h1: clamp(2.625rem, 4.5vw, 4rem);
  --font-h2: clamp(2.125rem, 3.8vw, 3.25rem);
  --font-h3: clamp(1.375rem, 2.1vw, 1.75rem);
  --font-h4: clamp(1.125rem, 1.6vw, 1.375rem);

  --font-body-lg: 1.125rem;
  --font-body: 1rem;
  --font-body-sm: 0.875rem;
  --font-label: 0.8125rem;
  --font-control: 0.875rem;
  --font-caption: 0.75rem;
  --font-micro: 0.6875rem;
}
```

These values assume a 16px root size.

For unusually narrow screens:
- Avoid headline clipping.
- Allow intentional line wrapping.
- Use `max-width` on headings.
- Avoid forced `<br>` tags where natural wrapping works better.
- Check long city names, prices and navigation labels.

Do not scale headings solely based on viewport width if the actual text length requires a different maximum.

---

## 7. Weight hierarchy

The weight system should be deliberate.

| Element | Weight |
|---|---:|
| Hero H1 | Lexend 700 |
| Main section H2 | Lexend 600 or 700 |
| Card heading | Lexend 600 |
| Step title | Lexend 600 |
| Price amount | Lexend 700 |
| Trust metrics | Lexend 700 |
| Navigation | Poppins 500 |
| Primary CTA | Poppins 600 or 700 |
| Body paragraph | Poppins 400 |
| Secondary description | Poppins 400 |
| FAQ question | Poppins 600 |
| FAQ answer | Poppins 400 |
| Eyebrow label | Poppins 600–700 |
| Metadata | Poppins 400 or 500 |

Avoid making all text bold. Premium visual hierarchy depends on contrast between weights and sizes.

---

## 8. Line-height rules

Use line-height according to text purpose.

| Element | Recommended line-height |
|---|---:|
| Display heading | 0.98–1.05 |
| H1 | 1.00–1.08 |
| H2 | 1.02–1.12 |
| H3 | 1.15–1.25 |
| H4/H5 | 1.25–1.35 |
| Body large | 1.60–1.70 |
| Body normal | 1.60–1.70 |
| Body small | 1.50–1.65 |
| Navigation | 1.30–1.45 |
| Button text | 1.20–1.40 |
| Caption | 1.40–1.50 |
| Microcopy | 1.35–1.45 |

Do not use the tight headline line-height on paragraphs.

Use unitless line-height values so text scales predictably.

---

## 9. Letter spacing

Use negative tracking only on larger Lexend headlines.

| Element | Suggested letter spacing |
|---|---:|
| Display XL | `-0.055em` |
| H1 | `-0.045em` |
| H2 | `-0.040em` |
| H3 | `-0.025em` |
| H4/H5 | `-0.015em` |
| Body | `0` |
| Navigation | `0` |
| Buttons | `0` |
| Eyebrow | `0.10em` |
| Numeric metrics | `-0.025em` |

Do not apply strong negative tracking to Poppins body text.

For uppercase eyebrow labels, positive letter spacing should remain subtle and readable.

---

## 10. Typography by website component

### 10.1 Brand wordmark

Family: Lexend  
Weight: 700  
Desktop size: 17–20px  
Mobile size: 15–17px  
Letter spacing: `-0.02em`

The YES-SIR wordmark should be visually distinct from normal navigation text.

### 10.2 Header navigation

Family: Poppins  
Weight: 500  
Desktop size: 12–14px  
Mobile menu size: 14–16px  
Line-height: 1.35

Navigation should be legible without competing with the hero.

### 10.3 Hero

Eyebrow:
- Poppins 600
- 11–12px
- Uppercase or sentence case as appropriate
- Gold accent colour

H1:
- Lexend 700
- 64–76px desktop
- 42–52px mobile
- 0.98–1.05 line-height
- Maximum readable width
- Ivory primary text

Description:
- Poppins 400
- 16–18px desktop
- 14–16px mobile
- 1.6–1.7 line-height
- Constrained text width

CTA:
- Poppins 600–700
- 14px
- 1.3 line-height

### 10.4 Section heading

Eyebrow:
- Poppins 700
- 10–12px
- Uppercase
- Letter spacing around 0.10em

H2:
- Lexend 600–700
- 42–52px desktop
- 32–38px mobile
- 1.05–1.12 line-height

Description:
- Poppins 400
- 14–16px
- 1.65 line-height

### 10.5 Massage experience cards

Card title:
- Lexend 600
- 20–24px
- 1.2 line-height

Description:
- Poppins 400
- 13–14px
- 1.6 line-height

CTA:
- Poppins 600
- 13px

Do not compress treatment descriptions into tiny 9–11px text.

### 10.6 Booking steps

Step number:
- Lexend 600
- 12–14px

Step heading:
- Lexend 600
- 20–22px

Description:
- Poppins 400
- 14px
- 1.6 line-height

### 10.7 YesRoom / venue options

Eyebrow:
- Poppins 600
- 11px
- Uppercase

Heading:
- Lexend 600
- 28–34px
- 1.1 line-height

Description:
- Poppins 400
- 14px
- Readable over image overlays

### 10.8 Therapist experience

Section heading:
- Lexend 600–700
- 42–52px

Supporting copy:
- Poppins 400
- 14–16px

Feature list:
- Poppins 500
- 14px

Metric/profile number:
- Lexend 700
- 20–28px

Do not invent or display fake therapist names, degrees, experience or ratings.

### 10.9 City and pricing

City name:
- Poppins 600
- 14–16px

Price amount:
- Lexend 700
- 32–40px

Price unit:
- Poppins 500
- 12–13px

Tax and pricing qualifier:
- Poppins 400
- 12px minimum where it contains important information

A price should be visually prominent but its qualifier must remain easy to read.

### 10.10 Testimonials

Review text:
- Poppins 400
- 14px
- 1.65 line-height

Reviewer name:
- Poppins 600
- 13px

Review source / location:
- Poppins 400
- 12px

Rating:
- A visual icon or star indicator
- Must not be the only accessible representation of a rating

### 10.11 Privacy and service standards

Feature title:
- Poppins 600 or Lexend 600
- 15–18px

Feature description:
- Poppins 400
- 13–14px

Use readable line-height. These items communicate important trust information.

### 10.12 FAQ

Question:
- Poppins 600
- 14–16px
- 1.4 line-height

Answer:
- Poppins 400
- 14px
- 1.65 line-height

Accordion text must remain comfortably readable on mobile.

### 10.13 Footer

Column title:
- Poppins 600
- 13–14px

Links:
- Poppins 400
- 12–13px

Brand tagline:
- Poppins 400
- 13px

Copyright:
- Poppins 400
- 11–12px

Do not use tiny 8–9px footer typography for essential links.

---

## 11. Content width and readable line length

Typography is affected by the width of its container.

Recommended maximum line lengths:

| Content | Suggested maximum |
|---|---|
| Hero heading | 10–14 words or a deliberately composed short headline |
| Hero description | 45–65 characters per line |
| Main section description | 55–80 characters per line |
| Card description | 35–55 characters per line |
| FAQ answer | 65–85 characters per line |
| Footer description | 35–55 characters per line |

Use `max-width` in `ch` units where useful.

Example:

```css
.hero-description {
  max-width: 56ch;
}

.section-description {
  max-width: 68ch;
}

.faq-answer {
  max-width: 78ch;
}
```

Avoid long line lengths across the full desktop container.

---

## 12. Global CSS tokens

Add a canonical typography token layer in the existing global styles or `src/styles/typography.css`.

```css
:root {
  /* Font families */
  --font-display: "Lexend", "Arial", sans-serif;
  --font-body: "Poppins", "Arial", sans-serif;

  /* Display and heading sizes */
  --text-display-xl: clamp(3rem, 5.2vw, 4.75rem);
  --text-h1: clamp(2.625rem, 4.5vw, 4rem);
  --text-h2: clamp(2.125rem, 3.8vw, 3.25rem);
  --text-h3: clamp(1.375rem, 2.1vw, 1.75rem);
  --text-h4: clamp(1.125rem, 1.6vw, 1.375rem);
  --text-h5: 1rem;

  /* Body and interface sizes */
  --text-body-lg: 1.125rem;
  --text-body: 1rem;
  --text-body-sm: 0.875rem;
  --text-label: 0.8125rem;
  --text-control: 0.875rem;
  --text-caption: 0.75rem;
  --text-micro: 0.6875rem;

  /* Weights */
  --weight-regular: 400;
  --weight-medium: 500;
  --weight-semibold: 600;
  --weight-bold: 700;

  /* Line heights */
  --leading-display: 0.98;
  --leading-heading: 1.08;
  --leading-subheading: 1.22;
  --leading-body: 1.65;
  --leading-compact: 1.4;

  /* Letter spacing */
  --tracking-display: -0.055em;
  --tracking-heading: -0.04em;
  --tracking-body: 0;
  --tracking-eyebrow: 0.10em;
}
```

Use the tokens consistently rather than copying font declarations into every component.

---

## 13. Reusable typography classes

Suggested global utility classes:

```css
.type-display {
  font-family: var(--font-display);
  font-size: var(--text-display-xl);
  font-weight: var(--weight-bold);
  line-height: var(--leading-display);
  letter-spacing: var(--tracking-display);
}

.type-h1 {
  font-family: var(--font-display);
  font-size: var(--text-h1);
  font-weight: var(--weight-bold);
  line-height: var(--leading-display);
  letter-spacing: var(--tracking-heading);
}

.type-h2 {
  font-family: var(--font-display);
  font-size: var(--text-h2);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-heading);
  letter-spacing: var(--tracking-heading);
}

.type-h3 {
  font-family: var(--font-display);
  font-size: var(--text-h3);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-subheading);
}

.type-body {
  font-family: var(--font-body);
  font-size: var(--text-body);
  font-weight: var(--weight-regular);
  line-height: var(--leading-body);
}

.type-body-sm {
  font-family: var(--font-body);
  font-size: var(--text-body-sm);
  font-weight: var(--weight-regular);
  line-height: var(--leading-body);
}

.type-eyebrow {
  font-family: var(--font-body);
  font-size: var(--text-micro);
  font-weight: var(--weight-bold);
  line-height: var(--leading-compact);
  letter-spacing: var(--tracking-eyebrow);
  text-transform: uppercase;
}
```

If the existing project prefers component-scoped classes over global utilities, preserve that convention while using the same tokens.

---

## 14. Semantic HTML and heading hierarchy

Use actual semantic heading elements.

Recommended hierarchy:

- One primary `h1` for the page's main proposition.
- `h2` for each major landing-page section.
- `h3` for cards and subsections.
- `h4` only where a nested hierarchy is genuinely needed.

Do not select heading tags based only on their visual size.

Do not skip levels just to achieve a visual appearance.

Use CSS classes to style headings independently from their semantic level.

Paragraphs should be paragraphs; navigation labels and buttons should use their proper elements.

---

## 15. Typography on photography

Massage images are a core visual element of YES-SIR.

When text sits over photography:

- Use a sufficiently dark overlay.
- Keep a clear separation between heading and description.
- Use ivory for main headings.
- Use warm neutral text for descriptions.
- Keep line lengths short.
- Avoid thin font weights over photographic detail.
- Check contrast on the actual image crop at desktop and mobile sizes.

Do not assume that the same image crop will remain equally readable at every breakpoint.

---

## 16. Accessibility and readability

Follow WCAG 2.2 AA principles wherever practical.

Rules:

1. Normal paragraph text should generally be at least 14–16px.
2. Essential FAQ, pricing and booking content must not be rendered in tiny caption sizes.
3. Use 16px body text as the default on mobile where possible.
4. Maintain comfortable line height.
5. Do not use font weight alone to communicate an error or active state.
6. Keep heading line breaks intentional.
7. Do not use long uppercase paragraphs.
8. Avoid ultra-light text over dark photography.
9. Ensure zooming to 200% does not cause text clipping or overlap.
10. Ensure text remains usable with the font fallback.

Typography must work for users who read slowly, use browser zoom or access content on narrow mobile screens.

---

## 17. Responsive typography QA

Test all of the following viewports:

- 320 × 700
- 360 × 800
- 375 × 812
- 390 × 844
- 414 × 896
- 430 × 932
- 768 × 1024
- 820 × 1180
- 1024 × 768
- 1280 × 800
- 1366 × 768
- 1440 × 900
- 1600 × 900
- 1920 × 1080

Inspect:
- Hero title wrapping
- Section heading widths
- Card title wrapping
- Price labels
- City names
- Button text
- Navigation labels
- FAQ questions and answers
- Footer links

No important content may clip, overlap or become illegible.

---

## 18. Performance and loading

- Request only the required font weights.
- Use `display=swap` or an equivalent fallback strategy.
- Preconnect to the font provider if using Google Fonts.
- Avoid preloading every font.
- Do not load a separate font for each component.
- Avoid repeated CSS font declarations.
- Use fallback font stacks that preserve reasonable proportions.
- If using self-hosted fonts, ensure Vercel serves the files correctly.

Measure real font loading and layout shift where possible.

---

## 19. Typography QA checklist

Before release:

- [ ] Lexend is used for display and heading hierarchy.
- [ ] Poppins is used for body and interface content.
- [ ] Font weights are limited to the documented set.
- [ ] One clear page-level H1 exists.
- [ ] Section headings use a consistent scale.
- [ ] Body copy is comfortably readable.
- [ ] FAQ text is not too small.
- [ ] Pricing qualifiers are readable.
- [ ] Footer links remain usable.
- [ ] Mobile headings do not clip.
- [ ] Long text wraps naturally.
- [ ] Fallback fonts remain acceptable.
- [ ] No arbitrary font sizes proliferate across components.
- [ ] Font requests are not excessive.
- [ ] Browser zoom does not break layouts.

---

## 20. Change-control rule

When typography changes are needed:

1. Update the type tokens.
2. Update this document.
3. Apply the shared change to components.
4. Verify the page at the documented breakpoints.

Do not fix a typography issue in one component by introducing a random new size if the same rule should apply globally.

**Design principle:** Lexend establishes the confident YES-SIR identity; Poppins keeps service, booking and trust information clear. The system should feel premium through hierarchy and restraint, not oversized text or excessive boldness.
