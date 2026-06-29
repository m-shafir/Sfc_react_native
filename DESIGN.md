---
name: Culinary Operations System
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#45464d'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#9d4300'
  on-secondary: '#ffffff'
  secondary-container: '#fd761a'
  on-secondary-container: '#5c2400'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#0d1c2f'
  on-tertiary-container: '#76859b'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#ffdbca'
  secondary-fixed-dim: '#ffb690'
  on-secondary-fixed: '#341100'
  on-secondary-fixed-variant: '#783200'
  tertiary-fixed: '#d5e3fd'
  tertiary-fixed-dim: '#b9c7e0'
  on-tertiary-fixed: '#0d1c2f'
  on-tertiary-fixed-variant: '#3a485c'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-sm:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  headline-sm:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  data-mono:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  container-margin: 16px
  gutter: 12px
---

## Brand & Style

This design system is engineered for high-utility, professional environments where speed and accuracy are paramount. The aesthetic merges **Corporate Modernism** with subtle **Tactile** cues, creating a tool that feels reliable and authoritative yet accessible for on-the-move restaurant administrators.

The visual narrative focuses on "Efficiency and Warmth." By combining a disciplined, systematic layout with a warm, hospitality-inspired accent color, the system establishes a sense of trust and operational excellence. The UI is designed to minimize cognitive load during high-stress shifts through generous white space and high-contrast information hierarchies.

**Key Principles:**
- **Clarity over Decoration:** Every element serves a functional purpose; decorative flourishes are removed to favor data density.
- **High-Trust Reliability:** Deep, stable neutrals provide a grounded environment for critical staffing and financial data.
- **Urgency & Action:** A vibrant accent color is used sparingly to direct attention to active tasks and critical updates.

## Colors

The palette is anchored in **Professionalism and Safety**. 

- **Primary (Deep Navy):** Used for headers, navigation, and primary text to establish a grounded, authoritative feel.
- **Secondary (Safety Orange):** Reserved for primary calls-to-action, active states, and critical notifications, evoking the energy of a professional kitchen.
- **Neutrals:** A light off-white (`#F8FAFC`) background reduces glare and eye strain during long-form administrative tasks, while charcoal is used for secondary information.
- **Semantic Colors:** Strict adherence to Green (Active), Red (Inactive/Alert), and Amber (Pending) ensures staff status is scannable at a glance.

## Typography

The design system utilizes **Inter** for its exceptional legibility in data-heavy mobile interfaces. The scale is optimized for high information density, favoring smaller font sizes with generous line heights to ensure readability.

- **Headers:** Utilize semibold weights with tight letter spacing for a punchy, professional look.
- **Body:** Standardized at 14px for maximum balance between density and legibility on mobile devices.
- **Labels:** Uppercase labels with slight tracking are used for section headers and table captions to create clear visual separation.
- **Numerical Data:** For scheduling and hours, a monospaced font (JetBrains Mono) is used in specific data components to ensure digits align perfectly for easy comparison.

## Layout & Spacing

This design system employs a **Fluid Grid** based on an 8px square rhythm, optimized for a 4-column mobile layout. 

- **Margins:** A consistent 16px lateral margin is maintained across all mobile views.
- **Stacking:** Vertical spacing between cards and list items defaults to 12px to maximize the number of visible rows on a single screen.
- **Touch Targets:** All interactive elements maintain a minimum hit area of 44x44px, even if their visual representation is smaller, to accommodate fast-paced "on the move" interaction.
- **Density:** High-density mode is the default; padding inside containers is minimized (12px or 16px) to prioritize data visibility.

## Elevation & Depth

Elevation is used to communicate functional hierarchy through **Tonal Layering** and **Ambient Shadows**.

- **Level 0 (Background):** The base off-white surface (`#F8FAFC`).
- **Level 1 (Cards/Lists):** Pure white surfaces with a very soft, diffused shadow (0px 2px 4px rgba(15, 23, 42, 0.05)). This separates content without creating visual clutter.
- **Level 2 (Modals/Overlays):** Elevated surfaces with a more pronounced shadow (0px 10px 15px rgba(15, 23, 42, 0.1)) and a backdrop blur of 8px to maintain context while focusing on the task.
- **Interactive States:** On press, cards should visually "sink" by reducing shadow spread, providing tactile feedback to the user.

## Shapes

The shape language is **Refined and Modern**. 

- **Primary Radius:** 8px (`rounded-md`) is the standard for cards, input fields, and buttons. This provides a soft, approachable feel while maintaining a structured, professional appearance.
- **Large Components:** 16px (`rounded-xl`) is reserved for large bottom sheets or distinct container sections.
- **Status Pills:** Fully rounded (capsule) shapes are used for status indicators (e.g., "On Shift") to distinguish them clearly from interactive buttons.

## Components

### Buttons
- **Primary:** Solid Deep Navy or Safety Orange for high-priority actions. 8px radius.
- **Secondary:** Ghost style with a 1px border of the primary color.
- **Icon Buttons:** Circular background for navigation, but square (8px radius) for utility actions like "Add Staff."

### Inputs & Forms
- **Fields:** White background with a 1px border (`#E2E8F0`). On focus, the border shifts to Safety Orange with a 2px outer ring of low-opacity orange.
- **Labels:** Positioned above the field in `label-md` style for constant visibility.

### Cards & Lists
- **Staff Cards:** Feature a left-aligned avatar, name in `headline-sm`, and a right-aligned status pill. 
- **Dividers:** Subtle 1px lines (`#F1F5F9`) used to separate list items without adding bulk.

### Icons
- **Navigation:** 24px Outline style for a clean, lightweight look.
- **Actions:** 20px Solid style (e.g., a solid '+' for 'Add Shift') to provide more visual weight to interactive triggers.

### Status Indicators
- **Active:** Green dot or pill with white text.
- **Inactive:** Slate gray pill.
- **Urgent:** Safety orange text with a subtle background tint.