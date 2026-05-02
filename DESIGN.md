# MediCore Design System

## Color Tokens

| Token | Value | Usage |
|---|---|---|
| `background` | `#F5F3EF` | App background (warm cream) |
| `surface-container-lowest` | `#ffffff` | Floating cards, panels |
| `primary` | `#00696f` | Teal dark — sidebar active text, primary buttons |
| `primary-container` | `#0ea5ae` | Teal bright — icons, badges, chart lines |
| `secondary` | `#4953bc` | Lavender — secondary accents, secondary chart |
| `secondary-container` | `#8792fe` | Lavender light |
| `error` | `#ba1a1a` | Critical alerts, validation errors |
| `on-surface` | `#171d1d` | Primary text |
| `on-surface-variant` | `#3d494a` | Muted / secondary text |
| `outline-variant` | `#bcc9ca` | Dividers, card borders |
| `brand-dark` | `#1A1918` | Headline pill callouts |

## Typography

| Role | Font | Weight | Size |
|---|---|---|---|
| Page headline | Newsreader (serif) | 500 | 48px |
| Section heading | Manrope | 800 | 32px |
| Card heading | Manrope | 700 | 24px |
| Body text | Manrope | 400 | 16px |
| Pill callout / button | Manrope | 600 | 14px |
| Label caps | Manrope | 700 | 12px + 0.05em tracking |

### Headline Pill Pattern
Key words in Newsreader headlines are wrapped in a `#1A1918` pill with white Manrope text:
```jsx
<h1 className="font-h1-editorial text-h1-editorial">
  Dashboard <span className="bg-brand-dark text-white px-4 py-1 rounded-full font-pill-callout text-[13px]">Overview</span>
</h1>
```

## Layout

- **Sidebar**: 260px fixed left, `#FAF9F6` background, `border-r border-outline-variant/30`
- **Top bar**: 72px fixed, `bg-white/80 backdrop-blur-md border-b`
- **Main canvas**: `ml-[260px] mt-[72px]`, `bg-background`, `p-10`
- **Spacing unit**: 8px (multiples thereof for all spacing)
- **Card gap**: 24px

## Component Inventory

### Badge
```tsx
<Badge variant="dark|teal|red|muted|lavender|active|critical|inactive">...</Badge>
```
All badges use `rounded-full` (999px).

### Button
```tsx
<Button variant="primary|secondary|ghost|outline" icon="material_icon" loading={false}>
  Label
</Button>
```
All buttons use `rounded-full`.

### StatCard
White floating card with teal/red/neutral accent, KPI number, trend indicator, and Framer Motion stagger entrance.

### Sidebar NavItem active state
- Background: `bg-primary-container/10`
- Text: `text-primary-container`
- Icon: FILL=1

### Floating card elevation
- Level 1: `shadow-[0_2px_10px_rgba(0,0,0,0.03)]` — default cards
- Level 2: `shadow-[0_8px_30px_rgba(0,0,0,0.06)]` — hover/elevated cards

### Background orbs
Two blurred gradient orbs (teal + purple) fixed-positioned as atmospheric depth elements, `pointer-events-none`, `-z-10`.
