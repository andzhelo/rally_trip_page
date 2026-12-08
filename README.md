# Rally landing pages

Landing pages for the Rally padel app. First page: padel trips abroad.

- Hebrew (RTL, default): `/trips/`
- English: `/en/trips/`

## Run

```bash
npm install
npm run dev
npm run build
```

## What the page does

A realistic 3D Earth sits behind the whole page. Scrolling flies a ball from Tel Aviv to four featured stops. At each one the camera dives and a full-screen photo of the city opens. Then comes "All destinations": every destination listed beside the globe. Hovering a name turns the globe to it; clicking a name or a marker dives in and opens its photo. After that, a three-question trip matcher picks a destination and opens it from the globe. The page ends with the App Store and Google Play links.

The featured stops are the `TOUR` list in `src/data/trips.ts`.

Add `?motion=off` (or use the system "reduce motion" setting) for a static version: no flight, plain full-screen photos.

## Structure

- `src/data/trips.ts`: destinations, matcher questions, links and all copy in both languages. Edit this file to change content.
- `src/components/TripsPage.astro`: page markup, shared by both languages.
- `src/scripts/earth.ts`: three.js Earth (day and night textures, clouds, atmosphere, route arcs, camera).
- `src/scripts/trips.ts`: scroll timelines, matcher, destination index, jumps.
- `src/styles/`: `tokens.css`, `base.css`, `trips.css`.
- `public/earth/`: Earth textures. `public/photos/`: photos and `CREDITS.md`.

## Before launch

- Destinations are demo content. No prices, dates or partners are shown. Replace with real trips in `src/data/trips.ts`.
- The Rally mark in the navigation is a text placeholder. Swap in the official logo file.
- Photos are free-licence Unsplash images (see `public/photos/CREDITS.md`). Replace with Rally's own photography when available.
