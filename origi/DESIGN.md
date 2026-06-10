---
name: Smile Safari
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
  on-surface-variant: '#404a38'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#707a66'
  outline-variant: '#bfcab3'
  surface-tint: '#2f6c00'
  primary: '#2f6c00'
  on-primary: '#ffffff'
  primary-container: '#5cb81d'
  on-primary-container: '#1a4200'
  inverse-primary: '#7edd43'
  secondary: '#0062a2'
  on-secondary: '#ffffff'
  secondary-container: '#62b0fe'
  on-secondary-container: '#004270'
  tertiary: '#c0000c'
  on-tertiary: '#ffffff'
  tertiary-container: '#ff7b6c'
  on-tertiary-container: '#790004'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#99fb5d'
  primary-fixed-dim: '#7edd43'
  on-primary-fixed: '#092100'
  on-primary-fixed-variant: '#215100'
  secondary-fixed: '#d1e4ff'
  secondary-fixed-dim: '#9dcaff'
  on-secondary-fixed: '#001d35'
  on-secondary-fixed-variant: '#00497c'
  tertiary-fixed: '#ffdad5'
  tertiary-fixed-dim: '#ffb4aa'
  on-tertiary-fixed: '#410001'
  on-tertiary-fixed-variant: '#930007'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  body-lg:
    fontFamily: Quicksand
    fontSize: 18px
    fontWeight: '500'
    lineHeight: 28px
  body-md:
    fontFamily: Quicksand
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 24px
  label-bold:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.05em
  caption:
    fontFamily: Quicksand
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
---

## Brand & Style

The brand personality is energetic, nurturing, and exceptionally approachable. Designed for a pediatric dentistry clinic, the visual language balances the clinical excellence parents expect with the playful distraction children need. The goal is to transform the potentially anxious experience of a dental visit into an adventurous "safari" for a healthy smile.

The design style is **Modern Tactile**. It utilizes soft, pillowy shapes, vibrant primary and secondary colors, and subtle depth through ambient shadows. This approach creates a "touchable" interface that feels safe and friendly. By combining high-contrast typography with generous white space, the system remains professional and easy to navigate for parents while maintaining a whimsical spirit through iconography and character-driven illustrations.

## Colors

The palette is directly inspired by the clinic's logo, using high-saturation tones to evoke a sense of play and vitality.

*   **Primary (Grass Green):** Used for growth, health, and primary "Go" actions. It represents the clinic's commitment to healthy development.
*   **Secondary (Royal Blue):** Establishes trust and professional authority. Used for navigation elements and informational headers.
*   **Tertiary (Playful Red):** Used sparingly for urgent notifications or high-energy accents.
*   **Accent (Sunny Yellow):** Used for highlights, stars, and celebratory elements (like "Check-up Complete" badges).
*   **Neutral:** A crisp, slightly cool off-white serves as the canvas, preventing the vibrant palette from becoming overwhelming and ensuring a clean, clinical feel.

## Typography

The typography strategy prioritizes warmth and legibility. **Plus Jakarta Sans** provides a modern, geometric foundation for headlines with soft terminals that feel friendly. **Quicksand** is used for body text; its rounded character strokes make long-form information feel less intimidating and more accessible to both children and adults.

For mobile devices, headlines scale aggressively to maintain a "bold and fun" look without causing excessive horizontal scrolling. All text should maintain a high contrast ratio against backgrounds to ensure accessibility for all users.

## Layout & Spacing

The design system employs a **Fluid Grid** model to accommodate the diverse range of devices used by busy parents.

*   **Desktop:** 12-column grid with 64px side margins. Content is organized into spacious "islands" to prevent visual clutter.
*   **Tablet:** 8-column grid with 32px side margins.
*   **Mobile:** 4-column grid with 16px side margins.

Spacing follows an 8px rhythmic scale. Generous vertical padding (`xl`) is used between sections to create a sense of calm and prevent the vibrant colors from feeling "crowded." Interactive elements (buttons, inputs) use a minimum height of 48px to ensure they are "thumb-friendly" for parents on the go.

## Elevation & Depth

Visual hierarchy is achieved through **Tonal Layers** and **Ambient Shadows**. Instead of harsh shadows, this system uses soft, wide-diffusion blurs tinted with the secondary blue color (at very low opacity) to create a "lifted" effect.

*   **Level 0 (Surface):** The neutral background.
*   **Level 1 (Cards/Containers):** Pure white surfaces with a soft 16px blur shadow (e.g., `0px 4px 16px rgba(0, 114, 188, 0.08)`).
*   **Level 2 (Interactive/Modals):** Elements that require immediate attention use a more pronounced shadow to appear closer to the user.

Outlines are rarely used; instead, subtle changes in background saturation or value differentiate distinct content zones.

## Shapes

The shape language is defined by **Pill-shaped** and extremely rounded corners. There are no sharp angles in the design system, mirroring the safety and gentleness of a pediatric environment.

*   **Buttons & Inputs:** Use full-radius (pill) ends.
*   **Cards:** Use `rounded-xl` (24px - 48px depending on size) to create a soft, friendly container.
*   **Icons:** Contained within circular or super-elliptical backgrounds.
*   **Imagery:** Photos of children and staff should always be masked into rounded shapes or organic, blob-like containers to maintain the playful aesthetic.

## Components

### Buttons
Primary buttons are pill-shaped, using the Grass Green background with white text. They should have a subtle "squishy" hover effect (scaling to 1.02x) to feel interactive and fun. Secondary buttons use the Royal Blue outline with a 2px border.

### Cards
Cards are the primary content vehicle. They feature white backgrounds, the Level 1 shadow, and a thick 8px top border in one of the brand colors (Green, Blue, or Yellow) to categorize content types (e.g., Green for services, Blue for doctor bios).

### Input Fields
Inputs are large and pill-shaped with a light neutral fill. On focus, the border transitions to Royal Blue. Labels always sit above the field in **Plus Jakarta Sans Bold**.

### Chips & Badges
Used for age groups (e.g., "Toddlers", "Teens") or status. These use highly saturated background colors with white text and are fully rounded.

### List Items
Interactive lists use generous padding (24px) and are separated by soft, light-gray dividers or placed inside individual mini-cards. Every list item should lead with a colorful icon or a "friendly" bullet point.

### Illustrations
Incorporate the crocodile character from the logo in varied poses (brushing teeth, wearing a cape) to act as a guide through the user journey, particularly on "Thank You" or "Success" screens.