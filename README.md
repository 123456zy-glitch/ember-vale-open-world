[![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/123456zy-glitch/ember-vale-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/123456zy-glitch/ember-vale-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

# 🌿 Ember Vale — an original open-world browser game

A complete, polished top-down open-world adventure that runs from a **single
HTML file**. Cross a living valley on foot or by car — pine forest, market
town, harbour, lighthouse, river bridge, crystal falls and a hilltop
observatory — help the townsfolk through a six-quest story, and light the
Lantern Festival.

Everything is original and generated in code: all art is drawn on `<canvas>`,
all sound is synthesized with WebAudio, and the game makes **zero network
requests** and uses **zero external assets** (no images, fonts, or libraries).

## ▶ How to play

Any one of these works:

1. **Just open the file** — double-click `game/index.html` in a desktop browser.
2. **Serve it locally** (optional):
   ```sh
   python3 -m http.server 8000        # then visit http://localhost:8000/game/
   # or
   deno run --allow-read --allow-net main.ts   # http://localhost:8000
   bun run main.ts
   ```

Desktop keyboard + mouse recommended.

## 🎮 Controls

| Input | Action |
|---|---|
| **W A S D** / arrow keys | Walk · drive (accelerate, brake/reverse, steer) |
| **Shift** | Sprint (uses stamina) |
| **E** | Talk to a nearby NPC / interact |
| **F** | Enter / exit a nearby vehicle |
| **Space** | Handbrake while driving |
| **Mouse click** | Set a waypoint (route line drawn on the world) |
| **Double-click** | Clear waypoint |
| **Mouse wheel** | Zoom camera |
| **M** | Full-screen map (all landmarks, quest route) |
| **P** / **Esc** | Pause |
| **N** | Sound on/off |
| **R** | Return to Market Square (if you get stuck) |

## ✨ Features

- **Large open world** (3600 × 2600) with distinct regions: Pinewood Hollow
  forest, Market Square town, Ember Harbour and the sea, Gullwing Lighthouse,
  a river crossed only at Willow Bridge, Crystal Falls, sandy crystal hills,
  the Starfall Observatory, Old Bramble Mill (turning sails), and the Sunken
  Arch ruins — **9 discoverable landmarks** with XP rewards.
- **Road network & routes** — highways, lanes and diagonals connect every
  region; a golden dashed route line and ◆ beacon always point to your quest
  objective, and clicking sets your own teal waypoint route.
- **Six-quest story** mixing talk, collect and deliver objectives: sunpetals
  for the baker, a parcel run to the lighthouse, singing crystals for the
  astronomer, and hanging the festival lanterns — with coins, XP and levels.
- **Vehicles** — five named cars parked around the valley. Enter with **F**,
  drive with real acceleration/steering/handbrake physics, dust trails,
  headlight cones at night, and a synthesized engine hum.
- **12 named NPCs** who wander their neighbourhoods, face you when you
  approach, and chat (quest dialogue takes priority over small talk).
- **Day/night cycle** (1 game hour = 30 s) with sunrise/sunset tinting, stars,
  glowing windows and street lamps, fireflies in the woods, and a rotating
  lighthouse beam.
- **HUD & maps** — health/stamina/XP bars, coins, shard counter, clock,
  quest tracker with live distance, an always-on **minimap**, and a labelled
  full map (**M**).
- **Extras** — 24 hidden star shards, start screen with a cinematic camera
  pan, pause and victory screens with run stats, particle bursts, drifting
  cloud shadows, animated water/fountain/waterfall, and optional synthesized
  sound effects + birdsong (toggle **N**).

## 🗂 Project structure

```
open-world/
├── game/
│   └── index.html   # the entire game: inline CSS + JS, canvas rendering
├── main.ts          # tiny local server stub that serves game/index.html
├── README.md
└── LICENSE          # MIT
```

## 🛠 Tech notes

- Vanilla HTML/CSS/JavaScript, one `<canvas>`, `requestAnimationFrame`,
  device-pixel-ratio aware, off-screen culling, y-sorted depth rendering.
- Deterministic seeded world generation (same valley every run).
- No build step, no dependencies, no network requests, no tracking.

## 📄 License

MIT — see [LICENSE](LICENSE). All names, characters, places and artwork are
original to this project.
