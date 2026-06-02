---
name: TecnoFox Digital Core
colors:
  surface: '#1E293B'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#cbc3d7'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#958ea0'
  outline-variant: '#494454'
  surface-tint: '#d0bcff'
  primary: '#d0bcff'
  on-primary: '#3c0091'
  primary-container: '#a078ff'
  on-primary-container: '#340080'
  inverse-primary: '#6d3bd7'
  secondary: '#adc6ff'
  on-secondary: '#002e6a'
  secondary-container: '#0566d9'
  on-secondary-container: '#e6ecff'
  tertiary: '#ffb690'
  on-tertiary: '#552100'
  tertiary-container: '#ec6a06'
  on-tertiary-container: '#4a1c00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#d0bcff'
  on-primary-fixed: '#23005c'
  on-primary-fixed-variant: '#5516be'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#adc6ff'
  on-secondary-fixed: '#001a42'
  on-secondary-fixed-variant: '#004395'
  tertiary-fixed: '#ffdbca'
  tertiary-fixed-dim: '#ffb690'
  on-tertiary-fixed: '#341100'
  on-tertiary-fixed-variant: '#783200'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
  text-main: '#F8FAFC'
  text-muted: '#94A3B8'
  neon-glow: rgba(139, 92, 246, 0.3)
typography:
  hero-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  hero-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.01em
  h1:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
  h1-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.2'
  h2:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: '1.3'
  h2-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  touch-target-min: 48px
  gutter: 1rem
  margin-mobile: 1rem
  margin-desktop: 2rem
  max-width: 1280px
---

## Brand & Style

The design system is engineered for the high-performance world of consumer technology retail. It embodies a **Cyberpunk-adjacent Modernism**—a style that balances professional reliability with the high-octane energy of gaming and hardware culture. The visual language is defined by deep immersion, utilizing a dark-mode-first approach that makes products feel like premium artifacts.

**Design Pillars:**
- **Atmospheric Depth:** Utilizing deep slate foundations and vibrant neon accents to create a "command center" feel.
- **Precision Engineering:** Sharp execution of interactive elements with clear, high-contrast feedback loops.
- **Velocity:** A mobile-first philosophy that prioritizes rapid navigation and thumb-driven interaction.

The overall aesthetic is **Corporate / Modern** injected with **High-Contrast / Bold** neon elements, ensuring the interface feels both trustworthy enough for high-value transactions and exciting enough for tech enthusiasts.

## Colors

The color palette is built on a "Dark Canvas" strategy. By using **Deep Slate (#0F172A)** as the primary background, we reduce eye strain and allow product photography to pop with maximum vibrance.

- **Primary (Vibrant Purple):** Used for structural identity, active states, and decorative borders that define the cyberpunk aesthetic.
- **Secondary (Tech Blue):** Reserved for secondary interactions, informational links, and hover states to provide a cooling contrast to the purple.
- **Tertiary/Accent (Fox Orange):** The highest priority color. Used exclusively for conversion-critical elements like "Buy" buttons, discount tags, and primary CTAs.
- **Surface (#1E293B):** Used to create containment and hierarchy for cards, navigation bars, and section backgrounds.

All text must maintain a minimum contrast ratio of 4.5:1 against the background/surface colors to ensure readability in high-tech environments.

## Typography

This design system utilizes **Inter** exclusively to lean into its systematic, utilitarian, and highly legible nature. The typographic scale is optimized for a **Mobile-First** implementation, ensuring that headlines remain impactful on small screens without causing excessive line-wrapping.

**Application Rules:**
- **Headlines:** Use tight letter-spacing and heavy weights (700-800) to create a bold, technical presence.
- **Body Text:** Use `body-lg` for general desktop reading and `body-sm` for mobile descriptions and technical specifications.
- **Labels:** Small caps with tracking are used for "Popular" badges, category tags, and secondary navigation indicators.

## Layout & Spacing

The layout follows a **Fluid Grid** model that transitions from a single-column vertical stack on mobile to a multi-column sophisticated grid on desktop.

**Key Constraints:**
- **Mobile (Default):** 1-column layout. Horizontal scrolling is permitted *only* for the Brands Carousel to maintain a compact vertical footprint.
- **Tablet (768px+):** Transition to 2-column grids for catalog items and brand grids.
- **Desktop (1024px+):** Content expands to a maximum width of 1280px. Navigation transitions from a hamburger menu to a horizontal list.
- **Rhythm:** A 4px/8px base unit is used for all internal padding. External section spacing should be generous (min 64px on mobile, 120px on desktop) to allow the "cyberpunk" elements to breathe against the dark canvas.

## Elevation & Depth

Visual hierarchy is achieved through **Tonal Layering** supplemented by **Neon Accents**. Because the background is a deep slate, elevation is communicated by moving to lighter shades of slate rather than using heavy shadows.

- **Level 0 (Background):** `#0F172A` - The base layer.
- **Level 1 (Surface):** `#1E293B` - Used for product cards and navigation bars.
- **Level 2 (Active/Hover):** Enhanced with a subtle `1px` border of `Primary Purple` or `Secondary Blue` to simulate a "lit" edge.
- **Interactive Depth:** Use **Backdrop Blurs** (12px - 20px) for the sticky navigation bar to maintain a sense of translucency and spatial awareness as users scroll through the hardware catalog.
- **Glow Effects:** High-priority elements (like the Fox Orange CTA) may use a soft orange outer glow (spread 10px, 20% opacity) to signify energy and interactivity.

## Shapes

This design system uses a **Soft (0.25rem)** roundedness level. This choice strikes a balance between the aggressive, sharp-edged nature of traditional cyberpunk design and the friendly, accessible requirements of modern consumer retail.

- **Buttons & Inputs:** `0.25rem` (4px) corner radius to feel "techy" and precise.
- **Product Cards:** `0.5rem` (8px) for larger structural containers to provide a premium, finished look.
- **Badges:** Use a "Pill" shape (full rounding) for discount tags and status indicators to differentiate them from functional UI components.

## Components

### Buttons
- **Primary (CTA):** Fox Orange background, white text. Must be `48px` minimum height on mobile.
- **Secondary:** Transparent with a 2px Purple border.
- **Interaction:** On hover, buttons should scale slightly (1.02x) and increase glow intensity.

### Product Cards
- **Background:** Surface color (`#1E293B`).
- **Structure:** Image at the top, followed by a padded content area. 
- **Detail:** Price should be displayed in a larger font weight using the Secondary Blue color for clear visibility.
- **Action:** A full-width Fox Orange button at the bottom of the card for "thumb-friendly" purchasing.

### Navigation (Mobile)
- **Container:** Sticky top, backdrop-blur effect.
- **Menu:** Full-screen overlay when the hamburger is active. Links must be centered with `48px` vertical spacing to prevent accidental taps.

### Interactive Feedback
- **Links:** Transition from Text Main to Secondary Blue on hover/active.
- **Touch Targets:** Every interactive element—including social icons and nav links—must strictly adhere to a `48px x 48px` minimum bounding box for mobile accessibility.

### Brands Carousel
- **Behavior:** Horizontal swipe on mobile with a hidden scrollbar. In desktop mode, logos switch from grayscale (default) to full color (hover).