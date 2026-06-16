# PAW Patrol Rescue — Claude Code Session Prompt
# ────────────────────────────────────────────────
# Paste this entire file at the start of every new Claude Code session.
# It gives Claude Code full context so you don't have to re-explain anything.

## Project overview
Building a pixel-art browser tap game for a 4-year-old. Falling objects, tap to rescue.
Read CLAUDE.md first — it has all constraints, the pixel art rules, and what NOT to do.

## Pre-built files (already exist — DO NOT recreate)
- src/data/pups.js         ← pup configs, colors, tool effects, scene colors
- src/data/objects.js      ← all 30 falling objects with pixel art draw hints
- src/engine/gameLoop.js   ← RAF game loop, state management, tap handler
- src/hooks/useProgress.js ← localStorage read/write
- src/hooks/useSound.js    ← Howler.js wrapper
- public/manifest.json     ← PWA config
- CLAUDE.md                ← full project brief

## What needs to be built (in order)
Build these one at a time. Each session should focus on ONE item.

### Session 1 — Scaffold
```
npm create vite@latest . -- --template react
npm install tailwindcss @tailwindcss/vite framer-motion howler
npm install -D vite-plugin-pwa
```
Then configure:
- vite.config.js: add VitePWA plugin pointing at public/manifest.json
- index.html: add Google Font link for "Press Start 2P", add Howler CDN script
- tailwind.config.js: standard setup
- src/App.jsx: screen router with useState('title' | 'pupselect' | 'game' | 'win')
- src/main.jsx: standard React 18 createRoot

### Session 2 — Title + Pup Select screens
- src/components/TitleScreen.jsx
  - Full screen canvas-style background (#1A1A2E dark blue)
  - "PAW PATROL RESCUE" in Press Start 2P font, pixel-styled
  - Big bouncing paw print play button
  - On mount: play theme sound (inside a click handler — NOT on mount directly)
  - On click: transition to pupselect

- src/components/PupSelectScreen.jsx
  - 2-column grid of 6 pup cards
  - Each card: pup color background, pup name in Press Start 2P, lock icon if locked
  - Tap pup card: play voice clip, animate card (Framer Motion scale bounce), go to game
  - Import useProgress to check which pups are unlocked

### Session 3 — Game canvas + HUD
- src/components/GameScreen.jsx
  - Canvas element: internal 320x480, CSS 640x960 (or 100vw/auto on mobile)
  - style: image-rendering: pixelated
  - On mount: call initGame() from engine/gameLoop.js
  - On unmount: call destroyGame()
  - Touch/click handler: convert event coords to canvas space, call handleTap()
  - HUD overlay (HTML, not canvas): stars, round number, pup name — use Press Start 2P
  - onStateChange callback: update HUD React state
  - onRoundComplete callback: show "GREAT RESCUE!" overlay for 2 seconds
  - onGameWin callback: navigate to WinScreen

### Session 4 — Renderer (draws everything on canvas)
- src/engine/renderer.js
  - drawFrame(ctx, state) — called every frame
  - drawBackground(ctx, pup) — sky color, ground strip, scene decorations
  - drawObject(ctx, obj) — dispatches to per-object draw functions
  - drawPup(ctx, pup, canvasWidth, canvasHeight) — pup sprite at bottom center
  - drawEffect(ctx, effect) — tool beam, pop, ripple effects
  - drawHitGlow(ctx, obj) — green border for good, red for bad
  - All drawing: ctx.fillRect() ONLY. No arc(). No images. Pure pixel rectangles.
  - Use PALETTE from pups.js for all colors

### Session 5 — Physics + Collision
- src/engine/physics.js
  - spawnObject(pup) — picks random good/bad object from pup's lists, random X, y=-20
  - Returns object: { id: uuid, type, x, y, speed, objDef, scale:1, opacity:1 }
  - X is randomized between 20 and 300 (canvas units)
  - Speed = current round speed from DIFFICULTY config

- src/engine/collision.js
  - checkHits(objects, tapX, tapY) — returns array of hit objects
  - Hit zone: Math.abs(obj.x - tapX) < 40 AND Math.abs(obj.y - tapY) < 60
  - This is intentionally generous — 4-year-old fingers are imprecise

### Session 6 — Win screen + progress save
- src/components/WinScreen.jsx
  - Big "YOU DID IT!" text in Press Start 2P
  - Pixel confetti animation (canvas-based, lots of colorful fillRects raining down)
  - Badge display for the pup just completed
  - "PLAY AGAIN" button → pup select
  - On mount: call unlockPup(pupId) and addStars() from useProgress

### Session 7 — Polish
- Add Framer Motion screen transitions (AnimatePresence wrapping screen components)
- Add pixel font to HUD elements
- Add canvas shake effect on bad hit (already in gameLoop — make sure it's wired)
- Test touch on mobile: check touch-action: manipulation is on canvas
- Test audio unlock on iOS (play a sound on the very first user tap)
- Add "Add to Home Screen" prompt after first win

## Coordinate system reminder
Canvas is 320×480 internally. It displays at 2× (640×960).
When converting touch/click events to canvas coords:
  const rect = canvas.getBoundingClientRect()
  const scaleX = 320 / rect.width
  const scaleY = 480 / rect.height
  const canvasX = (event.clientX - rect.left) * scaleX
  const canvasY = (event.clientY - rect.top) * scaleY

For touch events use event.touches[0].clientX/clientY.

## Common bugs to watch for
1. Game loop not stopping on unmount → always call destroyGame() in useEffect cleanup
2. Touch events firing twice → call e.preventDefault() on touchstart
3. Canvas blurry → make sure image-rendering: pixelated is on the canvas element itself
4. Audio silent on iOS → first sound MUST be inside a touch/click handler
5. Game state in React state → game loop vars (x, y, speed) must be in plain JS, not useState
ENDOFFILE