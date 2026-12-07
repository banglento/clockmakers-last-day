[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/banglento/clockmakers-last-day/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/banglento/clockmakers-last-day/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

Built for the [make.fun "Make the best point and click game" bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000).

# The Clockmaker's Last Day

A complete point-and-click adventure game, built for the make.fun
"Make the best point and click game" bounty. Vanilla JavaScript + canvas,
no libraries, no network requests — every pixel is drawn in code.

## The story

Mira, the clockmaker's apprentice, has one hour: the town clock stopped at
dusk, and the festival bell must ring at six. Explore the workshop at
sunset, talk to old Bram (he remembers everything you've done), mind the
cat on the windowsill, and wake the clock before the festival begins.

## How to play

- **Left-click** a hotspot to walk over and use it. Hover to see its name.
- **Right-click** anything to examine it.
- **Click an inventory item**, then click something in the room, to use the
  item there.
- The puzzle chain: open the **workbench drawer** for the Brass Key, take
  the **Oil Can** from the shelf, oil the rusted gears of the **grandfather
  clock**, then wind it with the key. The cat knows more than he lets on.

## Run it

```sh
node serve.ts
# open http://localhost:8080 in desktop Chrome
```

Screenshot states (real game states, for the maker only):

- `?shot=cover` — mid-game, both items, Bram talking, all labels on
- `?shot=bram` — opening talk with Bram
- `?shot=oiling` — gears freshly oiled
- `?shot=ending` — the bell has rung

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library.

## Layout

- `game/index.html` — page, dialogue box, inventory strip, ending card
- `game/src/main.js` — bootstrap, input, walking, actions
- `game/src/scene.js` — the painted workshop (canvas)
- `game/src/state.js` — game state and story stages
- `game/src/dialogue.js` — every line Bram, Mira and the cat say
- `game/src/hotspots.js` — hotspot shapes and walk-to spots
- `game/src/audio.js` — WebAudio ticks and the festival bell
- `game/src/shots.js` — `?shot=` presets for screenshots
