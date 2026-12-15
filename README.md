# twin-dusk

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/silentvow09/twin-dusk/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/silentvow09/twin-dusk/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twin Dusk** — an original spot-the-difference game in plain JavaScript, drawn entirely on one canvas. Five hand-painted scenes (a harbor at dusk, a morning market, a garden picnic, a night festival and a mountain station) each appear twice, side by side, with a handful of quiet changes hiding between them: a gull gone, a sail stripe recoloured, a lighthouse lamp out, a station sign misspelled. Find them all before the timer bar drains.

Click or tap a difference in either picture and both panels ring it with a green marker and a tick; the counter and pips track how many still hide. Quick consecutive finds build a combo multiplier, wrong taps cost five seconds and break the combo, and three hints per level pulse a dashed ring around a hiding change for a small score fee. Later scenes ask for more finds (7 up to 13) with sneakier changes. Finishing a level awards stars for clean, hint-free hunts and unlocks the next scene; running out of time reveals the ones you missed. All sound — combo chimes that climb in pitch, wrong-tap thuds, hint shimmers, a fanfare — is synthesised live with WebAudio. No dependencies, no network, no image files: every scene is vector drawing code.

Controls: mouse or touch to mark, arrow keys / WASD plus Enter for a keyboard crosshair, H for a hint, P to pause, M to mute, R to restart, 1–5 on the menu to jump to an unlocked level.

The code is split by job under `game/src/`: `config.js` (stage, panels, tuning), `drawkit.js` (shared canvas shapes), `scenes.js` (the five picture pairs and their differences), `state.js` (rules, combo scoring, progression), `render.js` (HUD, markers, overlays, menu), `input.js` (pointer and keyboard mapping), `audio.js` (synthesised sound), `shots.js` (screenshot scenes) and `main.js` (loop and wiring).

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a browser. No build step and no dependencies — Node 22 and a browser are all you need.

---

<sub>Entered on [make.fun](https://make.fun/?ref=r2192ssr&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
