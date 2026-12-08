# Design: Night Flight

The visual world of the padel trips page. It replaced an earlier bright, poster-like version that was rejected as generic and tiring to look at.

## Idea

One night flight around the world. The Earth is the stage, real photography is the reward at each stop, and the interface stays quiet so both can be seen.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `--night` | `#05070b` | Page background, space |
| `--night-2` | `#0c1017` | Raised surfaces (dialog) |
| `--light` | `#f1eee7` | Text, primary button fill |
| `--dim` | `#b4b8c0` | Secondary text |
| `--lime` | `#ccff00` | Rally accent: the ball, the home marker, the selected answer, the brand dot |

Colour comes from the Earth and the photos. Lime is the only accent and is used sparingly, never as a fill for large areas.

## Type

- Display: Frank Ruhl Libre Variable, weight 400, tight leading. Hebrew and Latin from one family.
- Text: Heebo Variable.
- The hero title is capped by viewport height so the call to action stays in the first screen.

## Layout

- The Earth canvas is fixed behind the page. In the hero it sits to the side opposite the headline (below it on phones).
- Each stop is a tall scroll section with a sticky full-screen view.
- Buttons have a 2px radius and a warm light fill. No cards, no gradients on text, no marquees.

## Motion

- Scroll drives everything on the route: flight along the arc, camera dive, photo opening as a circle from the city, then the city name and line.
- Easing for interface transitions: `cubic-bezier(0.23, 1, 0.32, 1)`.
- All destinations: the globe eases to the hovered or picked place, dives, and the photo opens as a circle from the globe's centre. Closing reverses it.
- Long jumps (matcher result, links to far sections) fade through a dark veil instead of scrolling past every stop.
- Reduced motion or `?motion=off`: no smooth scroll, no timelines, stops become plain full-screen photos.

## Imagery

Real photographs only, dark or dusk-toned where possible, with a scrim under text. Credits are in `public/photos/CREDITS.md`.
