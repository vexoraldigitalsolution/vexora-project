# Brand Identity & Design System (Phase 2)

This document defines the structure and conventions for Vexora's design system, implemented in `src/app/globals.css`, `src/app/layout.tsx`, and `src/components/ui/`.

## 1. Design Tokens (`src/app/globals.css`)

All theme values are defined as CSS custom properties and mapped via Tailwind CSS v4 `@theme inline`:

- **Colors**
  - `--background` / `--foreground`: Primary surface and text colors
  - `--primary` / `--primary-foreground`: Brand accent color for CTAs and active states
  - `--secondary` / `--muted`: Subtle surfaces, borders, and secondary text
  - `--accent`: Highlight badges and interactive focus rings
- **Typography**
  - Configured via `next/font/google` in `src/app/layout.tsx` (e.g., `Inter` or `Plus Jakarta Sans` for UI/display, `JetBrains Mono` for code/metrics)
  - Consistent heading hierarchy (`h1`–`h4`) with tight tracking on display headings
- **Spacing & Layout**
  - Max content width via `<Container />` (`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`)
  - Consistent vertical section rhythm (`py-16 md:py-24`)

## 2. Core UI Primitives (`src/components/ui/`)

| Component | Purpose |
| :--- | :--- |
| `Container` | Centered responsive page wrapper with horizontal padding |
| `SectionHeading` | Eyebrow badge, title, and optional subtitle with alignment options |
| `Button` | Primary, secondary, outline, and ghost variants + link support |
| `Card` | Consistent border, radius, padding, and hover elevation |
| `Badge` | Status, category, and technology tags |

## 3. Accessibility Rules

- Maintain WCAG AA color contrast for all text and interactive controls.
- Every interactive element must have a visible `focus-visible` ring.
- Respect `prefers-reduced-motion` for animations and transitions.
