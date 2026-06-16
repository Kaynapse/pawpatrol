# Paw Patrol Rescue Game — Claude Code Master Brief

## What this is
A browser-based pixel-art tap game for a 4-year-old. Objects fall from the top of the screen. The kid taps to fire their chosen pup's tool. Rescue good objects (glowing green), avoid bad ones (red-tinted). No fail states. No timers. Pure positive reinforcement.

## Pixel art style rules — MUST follow
- All rendering happens on a `<canvas>` element
- Canvas internal resolution: 320×480 (low res)
- Canvas CSS size: 640×960 (scaled 2×) on desktop, 100vw height-auto on mobile
- `image-rendering: pixelated` on the canvas element — this is what makes it look pixel art
- Font: "Press Start 2P" from Google Fonts — import it in index.html
- All drawing uses ctx.fillRect() for shapes — NO arc/bezier curves except for special effects
- Color palette is defined in src/data/pups.js — use only those hex values
- Pixel scale unit: 1 pixel on canvas = 2×2 CSS pixels after scaling

## Tech stack
- React 18 + Vite
- Tailwind CSS (for UI chrome outside the canvas only)
- Framer Motion (for screen transitions only — NOT used inside the canvas)
- Howler.js (for all audio)
- NO other game libraries — pure canvas 2D API

## Project structure
```
src/
  components/
    TitleScreen.jsx       — logo + play button
    PupSelectScreen.jsx   — 6 pup cards to choose from
    GameScreen.jsx        — the canvas game + HUD
    WinScreen.jsx         — celebration after 5 rounds
  engine/
    gameLoop.js           — pure JS game loop (no React)
    renderer.js           — all canvas drawing functions
    physics.js            — object spawning + movement
    collision.js          — tap hit detection
  data/
    pups.js               — pup configs (colors, tool, objects)
    objects.js            — all falling object definitions
  hooks/
    useProgress.js        — localStorage read/write
    useSound.js           — Howler.js wrapper
  App.jsx                 — screen router
  main.jsx
public/
  manifest.json           — PWA config
  sounds/                 — audio files go here
```

## Screen flow
TitleScreen → PupSelectScreen → GameScreen → WinScreen → PupSelectScreen

## Game loop (implement in engine/gameLoop.js)
- Use requestAnimationFrame — NOT setInterval
- Game state is a plain JS object (not React state) updated each frame
- React only reads game state to render the HUD (stars, round number)
- Canvas drawing happens entirely in renderer.js, called from the game loop
- Tap/click fires from React event on the canvas element, passed into the engine

## Difficulty scaling
- Round 1: 2 objects max on screen, fall speed 1.2 px/frame
- Each round: +0.3 speed, +1 max objects (cap at 5 objects, speed cap at 2.8)
- Objects spawn from random X positions, staggered timing

## No fail state rule
- Missing objects is fine — they just fall off screen
- Hitting a bad object: canvas shakes (offset canvas position +/-4px for 300ms), play oops sound, NO score penalty
- Round ends ONLY on success: rescue 8 good objects to complete the round
- 5 rounds = win screen

## Hit detection (collision.js)
- On tap at (tapX, tapY): find all objects where abs(obj.x - tapX) < 40 AND abs(obj.y - tapY) < 60
- Tool effect animation: draw the pup tool beam from pup position upward to tapY
- If hit: object pops (scale up then disappear), +1 star
- If miss: small ripple effect at tap point

## Audio (needs Howler.js)
Load all sounds in useSound.js. Play on:
- Title screen load: theme music loop (low volume 0.3)
- Pup selected: "[pup name]!" voice clip
- Good catch: cheer jingle
- Bad hit: soft "oof" sound
- Round complete: fanfare
- Win screen: big celebration music

IMPORTANT: On mobile Safari, audio context is locked until first user gesture.
Howler handles this automatically — just make sure the first sound plays inside
a click/touch handler, not on mount.

## Mobile requirements
- touch-action: manipulation on canvas (prevent zoom on double-tap)
- Listen to touchstart for taps, not click (lower latency)
- Portrait orientation primary — add orientation lock via manifest
- Safe area: wrap game in padding that respects env(safe-area-inset-*)
- Minimum tap target: 80x80 canvas pixels

## PWA
- manifest.json is already set up (see public/manifest.json)
- Add a service worker via vite-plugin-pwa
- Install prompt: after first play session, show "Add to home screen" suggestion

## localStorage schema (useProgress.js)
Key: "pawpatrol_progress"
Always JSON.parse with a try/catch and fall back to default state.
Shape:
{
  unlockedPups: ["chase"],
  badgesEarned: ["chase"],
  totalStars: 42,
  lastPlayed: "2024-01-15"
}

## Pixel art drawing guide (renderer.js)
Draw everything with fillRect. All shapes are rectangular pixel blocks.
Keep all drawing as fillRect calls — no circles, no curves in the game canvas.

## Color palette (also in pups.js)
Chase:    #4A90D9 (blue),   #F5D5A0 (tan)
Marshall: #E84040 (red),    #F5D5A0 (tan)
Rubble:   #F5A623 (yellow), #8B4513 (brown)
Rocky:    #4CAF50 (green),  #9E9E9E (grey)
Zuma:     #FF7043 (orange), #F5D5A0 (tan)
Skye:     #F48FB1 (pink),   #F5D5A0 (tan)
Background sky: #87CEEB
Ground: #8B6914
UI pixel border: #2C1810

## What NOT to do
- Do not use canvas arc() for game objects — rectangles only
- Do not use React state for game loop variables (position, velocity) — use a ref or module-level var
- Do not import any physics engine
- Do not use setTimeout for the game loop — only requestAnimationFrame
- Do not add a pause menu or settings screen — keep it simple
