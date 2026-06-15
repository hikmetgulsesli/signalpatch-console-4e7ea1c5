---
name: SignalPatch Console
colors:
  surface: '#fcf8fa'
  surface-dim: '#dcd9db'
  surface-bright: '#fcf8fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f5'
  surface-container: '#f0edef'
  surface-container-high: '#eae7e9'
  surface-container-highest: '#e4e2e4'
  on-surface: '#1b1b1d'
  on-surface-variant: '#45464d'
  inverse-surface: '#303032'
  inverse-on-surface: '#f3f0f2'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#0058be'
  on-secondary: '#ffffff'
  secondary-container: '#2170e4'
  on-secondary-container: '#fefcff'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#271901'
  on-tertiary-container: '#98805d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#adc6ff'
  on-secondary-fixed: '#001a42'
  on-secondary-fixed-variant: '#004395'
  tertiary-fixed: '#fcdeb5'
  tertiary-fixed-dim: '#dec29a'
  on-tertiary-fixed: '#271901'
  on-tertiary-fixed-variant: '#574425'
  background: '#fcf8fa'
  on-background: '#1b1b1d'
  surface-variant: '#e4e2e4'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-caps:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  data-mono:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  container-margin: 16px
  gutter: 12px
---

## Brand & Style
The design system is engineered for high-utility browser operations where data density and cognitive clarity are paramount. The brand personality is clinical, reliable, and strictly functional, prioritizing the speed of information retrieval over aesthetic flair.

Drawing from **Modern Minimalism** and **Systematic Design**, the UI avoids "delight" in favor of "efficiency." The emotional response should be one of calm control—providing operators with a silent, dependable cockpit for monitoring delivery pipelines, job statuses, and code reviews. Visual noise is treated as technical debt; every line, color, and margin must serve a diagnostic purpose.

## Colors
The color architecture uses a "Signal-to-Noise" philosophy. The background and structural elements reside in a neutral grayscale to recede into the periphery. 

- **Primary & Neutral:** Deep slate and cool grays define the chrome, borders, and text.
- **Semantic Accents:** Color is reserved strictly for status communication. 
    - **Blue (Info):** Ongoing processes or neutral observations.
    - **Amber (Warning):** Items requiring attention but not yet failing.
    - **Red (Critical):** Delivery failures or blocked PRs.
    - **Green (Pass):** Completed jobs and merged reviews.
- **Interaction:** Subtle shifts in gray scales indicate hover and active states, ensuring the interface remains calm during high-intensity operations.

## Typography
The system utilizes **Inter** for its exceptional legibility at small sizes and high X-height, which is critical for dense tabular data. **JetBrains Mono** is introduced for IDs, commit hashes, and log snippets to provide a clear visual distinction between prose and technical strings.

The scale is intentionally constrained, keeping most text between 12px and 14px to maximize data visibility. Bold weights are used sparingly—only to denote hierarchy or active states. Tracking is tightened on headlines and opened slightly on labels to maintain readability in cramped layouts.

## Layout & Spacing
This design system employs a **Fixed-Fluid Hybrid** layout focused on a 4px baseline grid. 

- **Density:** Padding is kept to the functional minimum (8px or 12px) to allow for more rows in tables and more cards in a viewport.
- **Grid:** A 12-column grid is used for dashboard views, while sidebars are fixed at 240px to ensure the primary data workspace remains consistent.
- **Breakpoints:**
    - **Desktop (1280px+):** Full multi-pane view with persistent sidebars.
    - **Tablet (768px - 1279px):** Collapsible sidebars, horizontal scrolling permitted for wide data tables.
    - **Mobile (<767px):** Single column stack; data tables transform into condensed list cards.

## Elevation & Depth
Elevation is communicated through **Low-Contrast Outlines** and subtle tonal shifts rather than dramatic shadows. 

- **Surface Levels:** The primary background uses the neutral base. Cards and containers use a pure white background with a 1px border (`#E2E8F0`).
- **Depth:** Shadows are used exclusively to indicate "Float" (e.g., dropdowns, tooltips, or modals). These shadows are tight, with a 4px to 8px blur and 5% opacity, ensuring they don't muddy the crispness of the grid.
- **Active State:** A 2px primary-colored border-left is used on cards or list items to indicate the current selection or focus.

## Shapes
The shape language is "Soft-Geometric." A standard radius of 4px (`rounded-sm`) is applied to all components—from input fields to cards. This slight rounding prevents the UI from feeling aggressive while maintaining the professional structure of a grid-heavy console.

- **Buttons/Inputs:** 4px radius.
- **Status Badges:** 2px radius (near-sharp) to distinguish them from interactive elements.
- **Data Containers:** 4px radius with 1px solid borders.

## Components
- **Buttons:** Deterministic and flat. Primary buttons use Slate-900. Secondary buttons use a white fill with a gray-300 border. No gradients.
- **Status Badges:** Small, condensed labels using `label-caps`. They utilize a light tinted background (10% opacity of the semantic color) with high-contrast text.
- **Data Tables:** The core of the system. 32px row heights, 1px horizontal dividers, and no vertical dividers. Zebra striping is used for long-form datasets.
- **Job Cards:** Bordered containers with a 12px internal padding. Title on the left, status badge on the right, and a mono-spaced timestamp at the bottom.
- **Input Fields:** Inset appearance with a 1px border. Focus state is a 1px primary blue ring with no outer glow.
- **PR Review Lists:** Interactive rows with "Action Required" markers using the amber warning color.