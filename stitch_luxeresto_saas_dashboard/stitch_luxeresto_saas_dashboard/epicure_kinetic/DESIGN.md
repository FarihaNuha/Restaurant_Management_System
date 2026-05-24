---
name: Epicure Kinetic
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
  on-surface-variant: '#ddc1ae'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#a48c7a'
  outline-variant: '#564334'
  surface-tint: '#ffb77d'
  primary: '#ffb77d'
  on-primary: '#4d2600'
  primary-container: '#ff8c00'
  on-primary-container: '#623200'
  inverse-primary: '#904d00'
  secondary: '#ffe2ab'
  on-secondary: '#402d00'
  secondary-container: '#ffbf00'
  on-secondary-container: '#6d5000'
  tertiary: '#c8c7b8'
  on-tertiary: '#303127'
  tertiary-container: '#abab9d'
  on-tertiary-container: '#3f3f34'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdcc3'
  primary-fixed-dim: '#ffb77d'
  on-primary-fixed: '#2f1500'
  on-primary-fixed-variant: '#6e3900'
  secondary-fixed: '#ffdfa0'
  secondary-fixed-dim: '#fbbc00'
  on-secondary-fixed: '#261a00'
  on-secondary-fixed-variant: '#5c4300'
  tertiary-fixed: '#e4e3d4'
  tertiary-fixed-dim: '#c8c7b8'
  on-tertiary-fixed: '#1b1c13'
  on-tertiary-fixed-variant: '#47483c'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  margin-safe: 40px
  gutter: 24px
  panel-padding: 32px
  stack-gap: 16px
---

## Brand & Style
The design system embodies a premium, futuristic aesthetic tailored for high-end restaurant management. It blends the structural precision of technical SaaS with the sensory elegance of fine dining. 

The visual language utilizes a **Glass-Neumorphic** hybrid style. This involves deep matte backgrounds punctuated by elevated translucent surfaces that appear to catch light at the edges. The goal is to evoke a sense of "digital alchemy"—where complex data feels fluid, tactile, and effortless.

**Key Principles:**
- **Cinematic Immersion:** Use of dark depth and high-contrast accents to focus the user's attention.
- **Tactile Precision:** Every interactive element should feel like a physical, high-end appliance control.
- **Sophisticated Motion:** Transitions should be eased and purposeful, mimicking the smooth service of a Michelin-star establishment.

## Colors
The palette is rooted in the warmth of a kitchen's hearth, now tempered by earthy, sophisticated neutrals. The base is a deep **Matte Black (#0A0A0A)**, providing a void-like canvas that allows vibrant oranges and ambers to glow with neon-like intensity.

- **Primary (Warm Orange):** Used for primary actions, branding, and active states.
- **Secondary (Amber):** Used for highlights, rewards, and premium status indicators.
- **Tertiary (Muted Sage):** A sophisticated, desaturated stone tone (#7C7C6F) used for secondary accents, subtle UI borders, and de-emphasized functional elements.
- **Typography (Off-White):** Softer than pure white to reduce eye strain in low-light environments and add a luxury feel.
- **Functional Accents:** Deep Red is reserved for urgent alerts (e.g., "Table Delayed"), while Neon Orange serves as a high-visibility accent for "Live" status updates.

## Typography
The typographic hierarchy contrasts the geometric, futuristic character of **Sora** (substituted for General Sans for its technological edge) with the utilitarian clarity of **Inter**.

- **Headlines:** Set in Sora with tight tracking for a cinematic, authoritative presence. 
- **Body:** Inter provides maximum legibility for dense table data and menu descriptions.
- **Technical Labels:** JetBrains Mono is utilized for status badges, IDs, and timestamps, reinforcing the "system" nature of the product.

**Styling Note:** Headlines should use `-0.02em` letter spacing to feel more "custom" and premium. All labels should be uppercase when used in small metadata contexts.

## Layout & Spacing
This design system uses a **Fluid-Responsive Grid** with a luxury "breathable" margin. 

- **Desktop:** 12-column grid with 40px outer margins. Elements are grouped into "floating" glass panels rather than edge-to-edge containers.
- **Mobile:** 4-column grid with 20px margins.
- **Spacing Rhythm:** Based on an 8px baseline. Use 32px or 48px padding for primary containers to maintain a sense of openness and "premium room."

Layouts should prioritize vertical scanning, with clear separation between the global navigation (sidebar) and the contextual work area.

## Elevation & Depth
Depth is the defining characteristic of the interface. We move away from traditional drop shadows in favor of **Internal Luminance and Backdrop Blurs**.

- **Base Layer:** Matte Black (#0A0A0A).
- **Glass Level (Surface):** Backdrop blur (20px - 40px) with a semi-transparent fill. Each glass panel must have a 1px solid top-border (white at 10% opacity) to simulate a "light catch" on the edge of a glass pane.
- **Neumorphic Level (Interactive):** Buttons and active cards use two shadows: a "top-left" glow (Primary color at 20% opacity) and a "bottom-right" deep shadow (Pure black at 50% opacity). This creates a physical "extrusion" from the dark background.
- **Floating Panels:** Use a 64px blur radius for ambient shadows to create significant separation from the background.

## Shapes
The shape language is defined by oversized, smooth radii that feel friendly yet modern.

- **Primary Containers:** 24px (rounded-xl) for all main dashboard cards and modals.
- **Buttons/Inputs:** 12px (rounded-lg) for a balanced, approachable feel.
- **Status Chips:** Full pill (100px) for maximum distinction from square content.

All borders should use a "subtractive" logic—darker than the background or slightly more transparent—to avoid a "boxed-in" feel.

## Components

### Buttons
- **Primary:** Warm Orange background, Off-White text. Elevation: Neumorphic "lift" on hover, "pressed" inset on click.
- **Ghost:** Transparent background with the "light-catch" 1px border. Glowing text on hover using Secondary or Tertiary accents.

### Glass Cards
Every card must implement `backdrop-filter: blur(24px)`. The border is a gradient: `linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.02))`.

### Inputs
Input fields are "inset" neumorphic wells. They appear carved into the glass surface. The active state features a soft external glow in Primary Orange.

### Tables (The "Ledger")
Row-based layout with no vertical dividers. Use a subtle horizontal line using the Tertiary Sage color at low opacity. On hover, the entire row should lift slightly and increase its backdrop blur.

### Status Indicators
Live kitchen statuses use a "pulse" animation—a soft, radiating circle of Neon Orange to signify urgency and real-time activity.