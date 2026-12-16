# Twice Upon a Time

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/rren7975-cell/best-spot-the-difference-game-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/rren7975-cell/best-spot-the-difference-game-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Competition: https://make.fun/c/best-spot-the-difference-game-20261216-0400

*A spot-the-difference gallery.* Eight illustrated scenes hang side by side,
each printed twice — and the second printing lies in exactly eight places.
A roof changes colour. A gull vanishes. A sign is repainted in the night.
Ring every lie before your misses run out.

The gallery: **The Lighthouse Harbor** at dawn, **Lantern Street, Kyoto** at
dusk, **The Alpine Cabin** in first snow, **The Desert Observatory** under
the Milky Way, **The Venice Canal** at golden hour, **The Forest Market**
under the canopy, **The Orbital Garden** in low orbit, and **The Paris
Café** at blue hour. Every scene is drawn twice from the same procedural
SVG code — no images, no assets, no network — so each difference is a real,
deliberate change: colour swaps, missing and extra objects, moved and
resized things, re-patterned cloth, flipped flags, and rewritten signs.

## How to play

The game opens straight into the first scene — no menus in the way.
**Click or tap either picture** where the two printings disagree; a gold
ring and a ✓ appear on both. The pips and counter track your progress.

- Consecutive finds build a **combo** that multiplies points; a miss
  breaks the chain, costs points, and burns one of your hearts.
- **Hint** (`H`) makes the quarter hiding one lie glow — but hints are few.
- Hold **Flicker** (`F`) to blink between the two printings; changed
  details shimmer against their surroundings.
- The **Magnifier** (`M`) is a brass lens that follows your cursor at 2.2×.
- Keys `1`–`8` jump between scenes, `R` restarts, `Esc` closes panels.

## Features

- **8 hand-crafted procedural SVG scenes, 64 differences** across 8 kinds
  of lie, each scene rendered live in both versions from one data model
- **Three difficulties** — Relaxed (unlimited misses, 6 hints), Classic
  (5 misses, 3 hints), Expert (3 misses, 1 hint, tighter click radius,
  2.5× score)
- **Gallery map** with live scene thumbnails, medals, best times/scores,
  and a **date-seeded daily scene** (the same for everyone, all day)
- **Gold / silver / bronze medals** against per-scene par times, time
  bonuses, and a win screen that lists the eight lies you caught
- **16 achievements** in the Logbook, persisted between visits
- Combo scoring, mistake feedback with shake and ✕ marks, confetti
  celebrations, and **synthesised WebAudio** sound (mutable, no audio files)
- Progress, settings and achievements kept in **localStorage**
- Responsive twin panels (stacked on phones), full touch support,
  keyboard play, visible focus rings, and `prefers-reduced-motion` respect
- Dark, elegant gallery framing so the bright scenes do the talking

## Run it

No build, no dependencies (Node 18+ for the server; the game itself is one
self-contained HTML file that also works opened straight from disk):

```sh
node serve.ts         # then open http://localhost:8080
# or simply open game/index.html in a browser
# (node main.ts is the make.fun entrypoint: it hands the game in and exits)
```

Run the data-integrity tests (scene/difference invariants, single-file
guarantees):

```sh
node tests/test.mjs
```

## Screenshots

| | |
|---|---|
| ![The Lighthouse Harbor, ready to play](screenshots/1-title.jpg) | ![Three lies ringed, combo running](screenshots/2-play.jpg) |
| ![The Gallery — pick a scene](screenshots/3-gallery.jpg) | ![Every lie found — gold medal](screenshots/4-win.jpg) |

## Layout

- `game/index.html` — the entire game: inline CSS/JS, procedural SVG
  painters, scene/difference data model
- `main.ts` — zero-dependency Node entrypoint that serves the game
- `serve.ts` — convenience launcher for the same server
- `tests/test.mjs` — node tests over the embedded scene data
- `screenshots/` — captures of the playable first screen, mid-game,
  gallery and win states (see `shots.json`)

## License

MIT — see [LICENSE](LICENSE).
