# Color Palette Reference

## Current Theme: Professional Corporate

Based on the Parra Jiménez Asesores brand palette, combining trust-focused blues with energetic teal accents.

### Primary Colors
- **Primary Blue**: `hsl(213, 74%, 39%)` - #1A6AAC
  - Used for: Primary buttons, main CTAs, brand elements

- **Secondary Teal**: `hsl(191, 52%, 64%)` - #75C1D3
  - Used for: Secondary buttons, accents, highlights

- **Hover State (Light Blue)**: `hsl(207, 52%, 51%)` - #3F88C5
  - Used for: Primary button hover states

- **Background**: `hsl(0, 0%, 100%)` - #FFFFFF
  - Used for: Page background, cards

### Text Colors
- **Foreground (Black)**: `hsl(0, 0%, 0%)` - #000000
  - Used for: Primary text, headings

- **Muted (Gray)**: `hsl(0, 0%, 40%)` - #666666
  - Used for: Secondary text, descriptions

### Neutral Colors
- **Border/Form Elements**: `hsl(214, 19%, 72%)` - #ACB1BF
  - Used for: Borders, input fields, dividers

- **Accent Gray**: `hsl(200, 24%, 73%)` - #ABB8C3
  - Used for: Subtle backgrounds, muted elements

### Accent Colors
- **Destructive (Red)**: `hsl(0, 84%, 60%)` - #E53E3E
  - Used for: Errors, delete actions, warnings

## How to Change Colors

### Method 1: Edit `src/index.css`
1. Open `src/index.css`
2. Find the `:root` section
3. Change the HSL values
4. Run `.\deploy.ps1` to deploy

Example:
```css
:root {
  --primary: 280 100% 70%;  /* Purple instead of cyan */
}
```

### Method 2: Use Color Picker
1. Go to https://hslpicker.com/
2. Pick your color
3. Copy the HSL values
4. Paste into `src/index.css`

## Color Usage in Components

### Tailwind Classes
- `bg-primary` - Primary color background
- `text-primary` - Primary color text
- `bg-card` - Card background
- `text-foreground` - Main text color
- `text-muted-foreground` - Secondary text

### Custom Gradients
- `var(--gradient-cyber)` - Primary blue to teal gradient: `linear-gradient(135deg, hsl(213 74% 39%) 0%, hsl(191 52% 64%) 100%)`
- `var(--gradient-dark)` - Dark blue gradient: `linear-gradient(180deg, hsl(213 74% 39%) 0%, hsl(213 74% 35%) 100%)`

### Design Details
- **Border Radius**: `1.125rem` (18px) - Rounded, approachable aesthetic
- **Shadows**: Soft blue-tinted shadows for depth
- **Contrast Strategy**: Dark blues paired with lighter teals for visual hierarchy

## Tips
- Always use HSL format: `hue saturation lightness`
- Keep saturation between 0-100%
- Keep lightness between 0-100%
- Test in both light and dark areas
