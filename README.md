# Wowfolio — Adriann Josh Romero

Personal portfolio built with Next.js 16, React 19, HeroUI v2, and Tailwind CSS v4. Bento-style draggable grid layout.

## Features

- Responsive bento grid with **All / About / Projects** layout presets
- Avatar toggle, photo stack, tech icon cloud, 3D model tile, and map placeholder
- Dark / light theme

## Getting Started

### Prerequisites

- Node.js v20+
- npm or yarn

### Installation

```bash
npm install
```

### Environment variables

You can copy `.env.local.example` to `.env.local` for notes. **Canonical site URL** for metadata, sitemap, and robots is set in `config/site.ts` (`siteConfig.url`), not from `process.env` — update that file when the domain changes.

Home page images live under `public/` (e.g. `public/avatar/me.png`, `public/scenery/ph/scene1.jpg`).

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech stack

- [Next.js 16](https://nextjs.org/)
- [React 19](https://react.dev/)
- [HeroUI v2](https://heroui.com/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Three.js](https://threejs.org/) / React Three Fiber
## Deployment

Deploy on [Vercel](https://vercel.com/) or any Next.js host.
