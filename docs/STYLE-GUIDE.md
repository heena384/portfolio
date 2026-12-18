# Dark Developer Portfolio — Starter Asset Pack

This pack accompanies the dark, clean portfolio mockup. It contains:

- Cropped visual references from the mockup (use as temporary placeholders/inspiration).
- A style guide with colors, typography, spacing, and layout suggestions.
- Google Fonts and icon-library setup suggestions.

IMPORTANT: the JPGs are crops from the full mockup screenshot, not the original source photography or editable project screenshots. For a production portfolio, replace them with your own project screenshots and properly licensed photos.

## 1. Visual direction

Professional dark mode, charcoal surfaces, off-white text, muted blue accents, restrained borders, and generous spacing.

## 2. Color palette

- Page background: `#0B1117`
- Main surface: `#111922`
- Raised card: `#151F29`
- Border: `#24313D`
- Primary text: `#F3F6FA`
- Secondary text: `#A7B4C3`
- Muted text: `#7F91A3`
- Accent blue: `#8ABEFF`
- Accent blue hover: `#6DA9F4`
- Accent blue soft background: `#172A3D`

Suggested CSS variables:

```css
:root {
  color-scheme: dark;
  --bg: #0b1117;
  --surface: #111922;
  --card: #151f29;
  --border: #24313d;
  --text: #f3f6fa;
  --text-muted: #a7b4c3;
  --text-subtle: #7f91a3;
  --accent: #8abeff;
  --accent-hover: #6da9f4;
  --accent-soft: #172a3d;
  --radius-card: 14px;
  --radius-button: 10px;
  --content-width: 1120px;
}
```

## 3. Google Fonts

Recommended font: **Inter**. It is crisp and professional and works well for UI and portfolio headings.

Add this inside `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
  rel="stylesheet"
/>
```

Then:

```css
body {
  font-family: "Inter", sans-serif;
}
```

Alternative: DM Sans if you want a slightly softer, friendlier look.

## 4. Type scale

- Hero name: `clamp(2.7rem, 6vw, 4.5rem)`, weight 700–800
- Hero role: `clamp(1.3rem, 2.5vw, 2rem)`, weight 500
- Section headings: `2rem` / weight 600
- Card headings: `1.05rem` / weight 600
- Body text: `1rem`, line-height `1.65`
- Eyebrow labels: `0.75rem`, uppercase, letter spacing `0.12em`

## 5. Spacing and shape

Use a simple 8px rhythm:

- 8px: icon/text gap
- 16px: compact card padding/gaps
- 24px: standard gaps
- 32px: section spacing
- 48–64px: large section spacing
- Card radius: 14px
- Button radius: 10px
- Main content max width: 1120px

## 6. Layout

Recommended sections:

1. Header — name/logo, Home, About, Projects, Experience, Contact, Resume button.
2. Hero — introduction, role, short value statement, primary/secondary CTA, social links, workspace image.
3. About — short paragraph and 3 qualities.
4. Skills — technology chips.
5. Projects — 3 cards with real screenshots, short descriptions, tech tags, live/demo and repository links.
6. Experience — timeline with truthful role, company, dates, and accomplishments.
7. Contact — short invitation and email/social links.
8. Footer — compact navigation and copyright.

Desktop: two-column hero, three-column project cards, max width 1120px.
Tablet: two-column project cards and reduced spacing.
Mobile: single column, stack hero content before image, make buttons comfortably tappable.

## 7. Images in this pack

- `images/hero-workspace-reference.jpg`
- `images/about-workspace-reference.jpg`
- `images/project-taskly-reference.jpg`
- `images/project-mealmate-reference.jpg`
- `images/project-devblog-reference.jpg`

These are only visual placeholders. Replace project crops with screenshots of your own projects before publishing.

## 8. Icons

Use Lucide for clean, consistent outline icons:
https://lucide.dev/

For a beginner-friendly setup, you can use SVG icons downloaded from Lucide, or use the Lucide CDN/JS approach once you're ready to add JavaScript. Don't mix many different icon styles.

## 9. Accessibility and polish

- Keep text contrast strong against dark surfaces.
- Use visible keyboard focus states.
- Add descriptive `alt` text to meaningful images.
- Avoid using color alone to convey information.
- Respect reduced-motion preferences if adding animations.
- Use real email, GitHub, LinkedIn, resume, and project URLs only when ready to publish.
- Do not publish placeholder contact details or invented work history.

## 10. Starter interaction ideas

- Underline or brighten navigation links on hover.
- Lift project cards by 3–4px on hover.
- Give primary buttons a subtle brighter blue on hover.
- Keep transitions short (150–220ms).
- Avoid excessive glow, animation, or gradients for a professional look.
