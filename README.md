# JJ — Artisanal Patisserie & Sculpted Cakes

A cinematic, scroll-driven 3D patisserie experience built with **React**, **TypeScript**, **Three.js / React Three Fiber**, **GSAP ScrollTrigger**, **Framer Motion**, **Lenis**, **Zustand**, and **Tailwind CSS**.

## Features

- **7-Scene Scroll-Driven Hero Story**: Scrubbed, reversible GSAP ScrollTrigger sequence (`700vh`, `power2.inOut` inertia) following a single signature cake through its opening drop, berry infusion, diagonal cross-section, vanilla cream cascade, dark chocolate seal, stoneware plating, and silver spoon crack.
- **9 Interactive 3D Cakes (`THE COLLECTION`)**: Each cake renders in 3D with continuous 20-second rotation, gentle float, drifting ingredients, cursor-tilt parallax, 360° drag-to-rotate, flavor-tinted background transitions, `01 / 09` index + progress line, and an exploded cross-section detail modal.
- **Editorial Sections**: Interactive Cross-Section (`Inside`), 4-Step Atelier Process (`Craft`), Heritage Timeline (`Story`), slide-in `Cart` drawer, live search, and adaptive `Header`.
- **Production Asset Specs**: See [ASSETS.md](./ASSETS.md) for frame-sequence and Draco/KTX2 GLB specifications.
- **Performance & Accessibility**: Capped DPR at 2, off-screen WebGL rendering pause via `IntersectionObserver`, `prefers-reduced-motion` support, and keyboard-accessible controls.

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
/src
  /app            App root and Lenis/ScrollTrigger orchestration
  /components
    /ui           Header, Button, Cursor, Cart, Loader, Overlays, CakeDetailModal, Footer
    /three        CakeModel, Scene, Toppings, Pour, Spoon
    /sections     Hero, Collection, Inside, Craft, Story
  /data           cakes.ts (10 cakes, 7 hero scenes, craft & story copy)
  /hooks          useScrollScene, useMouseParallax
  /store          cart.ts, scene.ts
  /styles         tokens.css, globals.css
```
