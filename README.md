# Brew Haus Café — website

A one-page site for **Brew Haus Café**, a neighbourhood café near Kabutar Khana in Dadar West, Mumbai.
It's built as a playful 3D showcase: a toon-shaded street you can scroll into, a latte that builds itself,
and a little 3D map of the neighbourhood.

Live: https://brewhaus-cafe-sample.vercel.app

## What's on the page

| Section | What it does |
| --- | --- |
| Hero | 3D model of the café front. The pigeons scatter when you wave or tap at them. |
| Walk inside | Scroll to walk through the door, past the mural wall to the brew bar. |
| Signature latte | The Biscoff Velvet Latte builds itself as you scroll: espresso, milk, crushed Biscoff and spice. |
| Menu | Category filter and tilting sticker cards for the café's 9 listed items. |
| Gallery | Polaroids on two washing lines: drag them, or tap one to open a full-screen viewer. |
| Rating | The café's Google rating, with links to read and leave reviews. |
| Visit | Live open/closed badge (Mumbai time), address, call and directions, and a 3D mini-map. |

Visitors who prefer reduced motion, or whose browser has no WebGL, get photo versions of every 3D scene.

## Editing the content

Almost everything a café owner would change lives in `src/data/`:

- `site.ts`: name, address, phone, hours, Google links and price range
- `menu.ts`: menu items, prices, categories and photos
- `gallery.ts`: gallery photos and captions

Photos are in `public/images/`.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check, then build to dist/
```

Built with Vite, React, TypeScript, Tailwind CSS, Framer Motion and three.js (React Three Fiber).
Deployed on Vercel; `vercel.json` sends every route to the app so direct links work.
