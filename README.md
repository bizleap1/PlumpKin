# PlumpKin — Baby & Kids Skincare E-Commerce Prototype

> **Tagline:** Little skin. Gentle love.

A custom-designed React + Tailwind CSS e-commerce prototype for **PlumpKin**, built with a warm, organic editorial aesthetic.

## Brand Colour Palette

- **Primary Colours:** Warm Pumpkin (`#E87A24`), Soft Apricot (`#F29F67`), Natural Green (`#306D29`), Warm Cream (`#FAF5EE`), Warm Cocoa (`#4A3222`)
- **Supporting & Soft Backgrounds:** Muted Sage (`#8FA382`), Oat & Foam (`#F2E6D5`), Sky Blue (`#60C1E5`), Sky Mist (`#EBF5F7`), Peach Tint (`#FDECE0`), Oat Tint (`#F6EFE4`), Sage Mist (`#EBF1E8`)
- **Original Logo:** Preserved unchanged in `src/components/common/PlumpkinLogo.jsx`

## Mascot Assets (`src/assets/mascot/`)

- `mascot-body-wash.png` — Bubbly tub mascot pose
- `mascot-shampoo.png` — Foamy shampoo mascot pose
- `mascot-body-lotion.png` — Towel-wrapped waving mascot pose

## Tech Stack

- React 18 (JavaScript / JSX only — no TypeScript)
- Vite
- Tailwind CSS + CSS custom properties (`src/styles/tokens.css`)
- React Router DOM v6 (lazy-loaded routes)
- React Context API (`CartContext`, `WishlistContext`, `ToastContext`) + LocalStorage persistence
- Lucide React icons & Framer Motion

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
