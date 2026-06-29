---
name: Kinetic Noir
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c9ac'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9379'
  outline-variant: '#444933'
  surface-tint: '#abd600'
  primary: '#ffffff'
  on-primary: '#283500'
  primary-container: '#c3f400'
  on-primary-container: '#556d00'
  inverse-primary: '#506600'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#ffffff'
  on-tertiary: '#2f3131'
  tertiary-container: '#e2e2e2'
  on-tertiary-container: '#636565'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#c3f400'
  primary-fixed-dim: '#abd600'
  on-primary-fixed: '#161e00'
  on-primary-fixed-variant: '#3c4d00'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Anton
    fontSize: 72px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: 0.02em
  headline-xl:
    fontFamily: Anton
    fontSize: 48px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Anton
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Anton
    fontSize: 28px
    fontWeight: '400'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  container-max: 1280px
  gutter: 20px
---

## Brand & Style

The design system is engineered for high-performance fitness environments, targeting an audience that values discipline, intensity, and data-driven progress. The aesthetic is rooted in **Modern Minimalism** fused with **Glassmorphism**, creating a high-energy, premium atmosphere.

The visual narrative relies on extreme contrast: a void-like deep black backdrop punctuated by electric neon accents. This evokes a "dark mode" sanctuary—like a focused, late-night high-end gym—where the only things that matter are the metrics and the movement. Elements are sleek, using translucent layers to imply depth and technical sophistication without cluttering the user's field of vision.

## Colors

The palette is dominated by **Pure Black (#000000)** and **Deep Carbon (#0A0A0A)** to provide an infinite-depth canvas. The primary driver is **Neon Lime (#CCFF00)**, used exclusively for high-priority actions, progress indicators, and critical brand moments. 

Secondary surfaces utilize a grayscale ramp that stays below 15% lightness to maintain the dark aesthetic. Pure White is reserved for high-readability body text and primary headlines. Translucent variations of white and lime are utilized for glassmorphic card backgrounds and subtle borders, ensuring elements feel layered rather than flat.

## Typography

Typography in this design system is built for impact. **Anton** is the choice for all display and headline roles; its condensed, heavy forms convey strength and urgency. All Anton headlines must be set in **Uppercase** to maintain the aggressive, athletic tone.

**Hanken Grotesk** provides a clean, technical counterpoint for body copy and data labels. It offers high legibility on dark backgrounds and handles complex fitness metrics with precision. Use increased letter spacing for smaller labels to ensure readability against the low-light background.

## Layout & Spacing

This design system uses a **Fluid Grid** model with a hard 8px rhythmic base. 

- **Mobile:** A single-column layout with 20px side margins. Key navigation is handled via a **Floating Bottom Dock** that uses a glassmorphic background.
- **Desktop:** A 12-column grid with 24px gutters. A fixed **Sidebar Navigation** persists on the left for quick access to workout logs, nutrition, and profile.
- **Content Density:** High-energy sections (marketing/hero) use `lg` and `xl` spacing for breathing room. Data-heavy sections (workout tracking/stats) use `sm` and `md` spacing to maximize information density.

## Elevation & Depth

Depth is established through **Backdrop Blurs** and **Tonal Layering** rather than traditional shadows.

1.  **Level 0 (Floor):** Pure Black (#000000).
2.  **Level 1 (Cards/Panels):** Glassmorphic surfaces with a 12px-20px backdrop blur and a `border_subtle_hex` stroke.
3.  **Level 2 (Modals/Popovers):** Slightly lighter fills with a 40px blur.
4.  **Accents:** Neon Lime elements should appear to "glow" slightly. This is achieved using a very soft, low-opacity outer glow (e.g., `0 0 15px rgba(204, 255, 0, 0.3)`) on progress rings and primary CTA buttons to simulate an emissive light source.

## Shapes

The shape language is "Sport-Modern"—it balances the aggression of sharp angles with the approachability of rounded corners. 

Standard components (Cards, Input Fields) use a **16px (1rem)** radius. Large container sections or featured hero images use **32px (2rem)** for a more custom, editorial look. Small utility elements like Tags or Chips utilize a **Pill (Full Circle)** radius to distinguish them from structural blocks.

## Components

### Buttons
- **Primary:** Neon Lime background with Black text. Bold weight, uppercase. Features a trailing arrow icon in a circular housing.
- **Secondary:** Ghost style with a 1px white border and white text.
- **Tertiary:** Pure text with a 2px underline in Neon Lime on hover.

### Progress Rings
Designed for performance tracking. The background track is a dark grey (15% white), while the active path is Neon Lime. Use a rounded stroke cap. For "over-achieving" metrics (e.g., 110% of goal), the stroke color shifts to a pure white glow.

### Cards
All cards must implement the glassmorphic treatment: a semi-transparent dark fill, a blur effect on the background, and a subtle 1px top-and-left border highlight to simulate a light source from the upper-left.

### Navigation
- **Mobile Dock:** A floating bar detached from the bottom edge. Glassmorphic fill. Icons are white when inactive, Neon Lime when active.
- **Input Fields:** Dark background (#0A0A0A) with a bottom-only 1px border. The border turns Neon Lime and 2px thick when focused.

### Chips/Tags
Small pill-shaped containers used for workout categories (e.g., "HIIT", "STRENGTH"). Use a 10% Neon Lime fill with Neon Lime text for high visibility.