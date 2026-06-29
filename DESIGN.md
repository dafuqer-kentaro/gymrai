# GYMRAI Design System — Kinetic Noir

> Generated from Google Stitch, extended with functional tokens for the GYMRAI Next.js implementation.

---

## 1. Design Tokens (CSS Custom Properties)

These tokens are implemented in `src/app/globals.css` and applied globally via `:root`.

```css
:root {
  /* ========================= */
  /* Colors — Primary Accent   */
  /* ========================= */
  --color-primary: #ccff00;            /* Neon Lime Accent */
  --color-primary-dim: #a6cf00;        /* Hover/pressed state for primary */
  --color-on-primary: #000000;         /* Text color on primary buttons */

  /* ========================= */
  /* Colors — Surface Palette  */
  /* ========================= */
  --color-surface: #131313;            /* Deep Noir Background */
  --color-surface-bright: #3a3939;     /* Card & Elevation Base */
  --color-surface-container: #1c1b1b;  /* Sidebar, nav bars, panels */
  --color-surface-glass: rgba(28, 27, 27, 0.6); /* Glassmorphism base */

  /* ========================= */
  /* Colors — Text Hierarchy   */
  /* ========================= */
  --color-on-surface: #ffffff;         /* Primary text on dark backgrounds */
  --color-on-surface-variant: #a0a0a0; /* Secondary/muted text */

  /* ========================= */
  /* Colors — Borders & Lines  */
  /* ========================= */
  --color-outline: rgba(255, 255, 255, 0.1); /* Dividers, card borders */

  /* ========================= */
  /* Typography                */
  /* ========================= */
  --font-headline: 'Anton', sans-serif;       /* Headlines — bold, athletic, uppercase */
  --font-body: 'Inter', sans-serif;           /* Body — clean, high-readability */

  /* ========================= */
  /* Border Radii              */
  /* ========================= */
  --radius-sm: 8px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-full: 9999px;

  /* ========================= */
  /* Effects & Glassmorphism   */
  /* ========================= */
  --backdrop-blur: 12px;
  --shadow-neon: 0 0 20px rgba(204, 255, 0, 0.15);
  --shadow-card: 0 4px 24px rgba(0, 0, 0, 0.5);
  --transition-snappy: 200ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

---

## 2. Responsive Layout Architecture

The app uses a **mobile-first bottom-nav stack** that transforms into a **persistent desktop sidebar** at `1024px`.

**Implementation:** `src/components/NavigationShell.tsx` renders both layouts and uses CSS/media queries to toggle visibility.

```css
/* Mobile: Bottom-Nav Stack */
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  padding-bottom: 80px; /* Space for floating bottom nav */
}

/* Desktop: Persistent Sidebar Layout */
@media (min-width: 1024px) {
  .app-shell {
    flex-direction: row;
    padding-bottom: 0;
  }

  .sidebar-nav {
    width: 280px;
    height: 100vh;
    position: sticky;
    top: 0;
    display: flex;
    flex-direction: column;
    border-right: 1px solid var(--color-outline);
    background: var(--color-surface);
  }

  .main-content {
    flex: 1;
    padding: 40px;
    max-width: 1400px;
    margin: 0 auto;
  }
}
```

### Layout Mapping to Next.js

| Layout Element   | CSS Class       | React Component / File                    |
|------------------|-----------------|-------------------------------------------|
| App wrapper      | `.app-shell`    | `src/components/NavigationShell.tsx`       |
| Desktop sidebar  | `.sidebar-nav`  | Rendered inside `NavigationShell` at ≥1024px |
| Page content     | `.main-content` | `{children}` slot in `NavigationShell`    |
| Mobile bottom nav| (fixed bottom)  | Rendered inside `NavigationShell` at <1024px |
| Root layout      | —               | `src/app/layout.tsx` (loads fonts, providers, shell) |

---

## 3. Core Component Styles

### Glassmorphic Cards

All dashboard cards, settings panels, chat bubbles, and content sections use this style.

```css
.card-glass {
  background: var(--color-surface-glass);
  backdrop-filter: blur(var(--backdrop-blur));
  -webkit-backdrop-filter: blur(var(--backdrop-blur));
  border: 1px solid var(--color-outline);
  border-radius: var(--radius-md);
  padding: 24px;
  box-shadow: var(--shadow-card);
  transition: var(--transition-snappy);
}

.card-glass:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-neon), var(--shadow-card);
}
```

### Dashboard Grid

The dashboard uses a responsive CSS Grid that scales from 1 column (mobile) → 2 columns (tablet) → 12 columns (desktop).

**Implementation:** `src/app/page.tsx` (Dashboard)

```css
.dashboard-grid {
  display: grid;
  gap: 20px;
  grid-template-columns: 1fr; /* Mobile default */
}

@media (min-width: 768px) {
  .dashboard-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1280px) {
  .dashboard-grid {
    grid-template-columns: repeat(12, 1fr);
  }

  .hero-widget { grid-column: span 8; }
  .side-widget { grid-column: span 4; }
  .half-widget { grid-column: span 6; }
  .full-widget { grid-column: span 12; }
}
```

### Progress Rings

SVG circular progress indicators for macro tracking on the Dashboard.

```css
.progress-ring-focal {
  width: 200px;
  height: 200px;
}

.progress-ring-mini {
  width: 80px;
  height: 80px;
}
```

---

## 4. Typography

### Headline Style (Anton)

Used for page titles, section headers, and branded elements. Always uppercase.

**Font import:** Loaded via `next/font/google` in `src/app/layout.tsx`.

```css
.text-neon-headline {
  font-family: var(--font-headline);
  text-transform: uppercase;
  color: var(--color-primary);
  letter-spacing: 0.05em;
  text-shadow: 0 0 10px rgba(204, 255, 0, 0.15);
}
```

### Body Text (Inter)

Used for all readable content — descriptions, numbers, sets/reps, chat logs.

---

## 5. Button Styles

### Primary Action Button (Neon Lime)

```css
.btn-primary {
  background: var(--color-primary);
  color: var(--color-on-primary);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border: none;
  border-radius: var(--radius-md);
  padding: 12px 24px;
  cursor: pointer;
  transition: var(--transition-snappy);
}

.btn-primary:hover {
  background: var(--color-primary-dim);
  transform: scale(1.02);
  box-shadow: var(--shadow-neon);
}
```

### Secondary / Outline Button

```css
.btn-secondary {
  background: transparent;
  color: var(--color-on-surface-variant);
  border: 1px solid var(--color-outline);
  border-radius: var(--radius-md);
  padding: 12px 24px;
  cursor: pointer;
  transition: var(--transition-snappy);
}

.btn-secondary:hover {
  color: var(--color-on-surface);
  border-color: var(--color-primary);
  background: rgba(204, 255, 0, 0.02);
}
```

---

## 6. Utility Classes

```css
.flex-between-center {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.flex-col-gap-md {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
```

---

## 7. Page ↔ Design Mapping

This table maps each Next.js page to the design components it should use.

| Page                              | Key Design Elements                                    |
|-----------------------------------|--------------------------------------------------------|
| `src/app/page.tsx` (Dashboard)    | `.dashboard-grid`, `.card-glass`, `.hero-widget`, `.progress-ring-focal`, `.progress-ring-mini` |
| `src/app/login/page.tsx`          | Centered `.card-glass`, `.btn-primary`, brand logo     |
| `src/app/workout-builder/page.tsx`| Full-screen `.card-glass` wizard, step animations       |
| `src/app/workout-tracker/page.tsx`| `.card-glass` exercise cards, rest timer, `.btn-primary` |
| `src/app/nutrition/page.tsx`      | `.card-glass` food log, quick-add chips, macro bars     |
| `src/app/ai-coach/page.tsx`      | Chat bubbles using `.card-glass`, `.btn-secondary`      |
| `src/app/analytics/page.tsx`     | `.card-glass` chart containers, `.dashboard-grid`       |
| `src/app/settings/page.tsx`      | `.card-glass` settings panels, toggle switches          |
| `src/app/glossary/page.tsx`      | `.card-glass` term cards, search input                  |

---

## 8. Implementation Notes

1. **Glassmorphism:** The `backdrop-filter` property is essential for the "Noir" depth effect. Ensure `-webkit-backdrop-filter` is included for Safari compatibility.
2. **Typography:** Import **Anton** (headlines) and **Inter** (body) via `next/font/google` in `src/app/layout.tsx`. Assign CSS variable overrides using the `variable` prop.
3. **Sidebar vs. Bottom-Nav:** Use a single `NavigationShell` component that conditionally renders both layouts. CSS media queries at `1024px` handle the switch — no JavaScript window-size detection needed.
4. **Tailwind CSS v4:** Register design tokens inside the `@theme` directive in `globals.css` so Tailwind utility classes can reference them (e.g., `bg-[var(--color-surface)]`).
5. **Build order:** Landing page → Login → Dashboard → Workout Builder → Workout Tracker → Nutrition → AI Coach → Analytics → Settings → Glossary.
