# Design System

LaunchSift combines portfolio-style centered layouts, premium cream-and-gold accents, and compact financial research density.

## Colors

| Token | Value | Usage |
|---|---|---|
| `--background` | `#080A0D` | Page background |
| `--surface` | `#11151B` | Cards, panels |
| `--surface-elevated` | `#181D25` | Elevated cards |
| `--surface-light` | `#F4F0E8` | Warm ivory sections |
| `--text-primary` | `#F4F0E8` | Primary text on dark |
| `--text-dark` | `#111318` | Text on light sections |
| `--text-muted` | `#9CA3AD` | Secondary text |
| `--accent` | `#E5B84B` | Primary accent (amber) |
| `--accent-soft` | `#F3D991` | Hover accent |
| `--positive` | `#62C98B` | Lower risk, strong momentum |
| `--warning` | `#E5B84B` | Moderate states |
| `--negative` | `#ED6A6A` | High risk, warnings |
| `--border` | `rgba(244,240,232,0.12)` | Thin borders |

## Typography

| Role | Font | Weight |
|---|---|---|
| Logo / display | Manrope | 700–800 |
| Body / UI | Inter | 400–600 |
| Metrics | IBM Plex Mono | 400–500 |
| Editorial emphasis | Cormorant Garamond (italic) | 400, sparingly |

Use `font-display`, default body, and `font-mono` utility classes.

## Spacing

Generous padding with fluid `clamp()` values. Section padding: `py-24 sm:py-32`. Card padding: `p-5` to `p-6`.

## Radius

- Small controls: `8px` (`--radius-sm`)
- Cards: `14px` (`--radius-md`)
- Large panels: `20px` (`--radius-lg`)
- Pills: `rounded-full` for filters and status badges only

## Shadows

Prefer thin borders over heavy shadows. Restrained amber glow via `.glow-accent` for emphasis only.

## Motion timing

| Token | Duration |
|---|---|
| Fast | 200ms |
| Normal | 350ms |
| Slow | 600ms |

Easing: `[0.22, 1, 0.36, 1]` for entrances. Respect `prefers-reduced-motion`.

## Score color rules

- **Risk:** 0–39 positive (green), 40–69 warning (amber), 70–100 negative (red)
- **Momentum:** 0–39 muted, 40–69 warning, 70–100 positive
- **Confidence:** 0–39 negative, 40–69 warning, 70–100 positive

Color is never the only indicator — always pair with text labels.

## Accessibility

- Semantic landmarks (`header`, `main`, `nav`, `footer`)
- Visible `:focus-visible` rings (accent color)
- Skip-to-content link
- Dialog focus trapping, Escape to close
- Chart text summaries alongside visuals
- Canvas marked `aria-hidden` when decorative
- Screen-reader labels on score displays

## 3D performance rules

- DPR cap: 1.5 desktop, 1.0 mobile
- Low-poly geometry, shared materials
- No real-time shadows or post-processing
- Pause animation when tab hidden (IntersectionObserver + `frameloop`)
- Lazy-load Canvas after hero HTML
- CSS/SVG fallback when WebGL fails or reduced motion is active
