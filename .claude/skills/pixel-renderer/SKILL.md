---
name: pixel-renderer
description: >
  Pixel art canvas rendering for the PAW Patrol game. Use this skill whenever
  writing or editing anything in src/engine/renderer.js, drawing pup sprites,
  drawing falling objects, drawing effects, drawing backgrounds, or any canvas
  drawing code. Also use when the user says "draw", "render", "sprite", "pixel",
  "canvas", "looks wrong visually", "the pup doesn't look right", or "add a new
  object". This skill must be used for ALL canvas drawing work — do not write
  fillRect drawing code without consulting it first.
---

# Pixel Renderer — PAW Patrol Game

## The one rule that governs everything
**ctx.fillRect() only.** No arc(), no bezier, no drawImage(), no SVG.
Every shape — characters, objects, effects, backgrounds — is made of stacked
and arranged rectangles. This is what makes it look pixel art.

If you catch yourself writing ctx.arc() for anything other than a debug circle,
stop and redesign the shape using rectangles.

---

## Canvas coordinate system

| Property | Value |
|---|---|
| Internal resolution | 320 × 480 (canvas units) |
| CSS display size | 640 × 960 desktop, 100vw/auto mobile |
| Scale factor | 2× (1 canvas unit = 2 CSS pixels) |
| Origin | top-left (0,0) |
| image-rendering | pixelated — MUST be on the canvas element |

**Critical**: All x/y coordinates in renderer.js are in canvas units (0–320, 0–480).
Never mix CSS pixels and canvas units. The 2× scaling is handled by the CSS alone.

### Convert tap events to canvas coords
```js
const rect = canvas.getBoundingClientRect()
const scaleX = 320 / rect.width
const scaleY = 480 / rect.height
const canvasX = (e.clientX - rect.left) * scaleX
const canvasY = (e.clientY - rect.top) * scaleY
```

---

## Color palette — use ONLY these values

Import from `src/data/pups.js`:
```js
import { PALETTE } from '../data/pups.js'
```

| Token | Hex | Use |
|---|---|---|
| PALETTE.chase | #4A90D9 | Chase blue |
| PALETTE.marshall | #E84040 | Marshall red |
| PALETTE.rubble | #F5A623 | Rubble yellow |
| PALETTE.rocky | #4CAF50 | Rocky green |
| PALETTE.zuma | #FF7043 | Zuma orange |
| PALETTE.skye | #F48FB1 | Skye pink |
| PALETTE.tan | #F5D5A0 | Snouts, skin |
| PALETTE.gold | #FFD700 | Stars, badges |
| PALETTE.black | #000000 | Outlines, eyes |
| PALETTE.white | #FFFFFF | Highlights |
| PALETTE.border | #2C1810 | UI pixel borders |
| PALETTE.sky | #87CEEB | Default sky |
| PALETTE.ground | #8B6914 | Default ground |
| PALETTE.goodGlow | #90EE90 | Green border on rescue objects |
| PALETTE.badTint | #FF6B6B | Red border on hazard objects |
| PALETTE.hudBg | #1A1A2E | HUD bar background |
| PALETTE.hudText | #FFFFFF | HUD text |
| PALETTE.starFull | #FFD700 | Earned star |
| PALETTE.starEmpty | #555555 | Unearned star slot |

Never hardcode a hex value that has a PALETTE token. Always use the token.

---

## Pixel art drawing patterns

### Building shapes from rectangles

Think in pixel grids. A 16×16 pup head is 16 columns × 16 rows of 1×1 squares.
You don't draw each pixel individually — you group runs of the same color into
one fillRect call.

**Example — a 10×10 orange kitten body with black eye dots:**
```js
// Body
ctx.fillStyle = '#FFA500'
ctx.fillRect(x, y, 10, 8)      // main body block

// Ears (2×2 corner blocks at top)
ctx.fillRect(x, y - 2, 2, 2)   // left ear
ctx.fillRect(x + 8, y - 2, 2, 2) // right ear

// Eyes (1×1 black dots)
ctx.fillStyle = '#000000'
ctx.fillRect(x + 2, y + 2, 1, 1) // left eye
ctx.fillRect(x + 7, y + 2, 1, 1) // right eye

// Snout (lighter centre block)
ctx.fillStyle = '#FFD580'
ctx.fillRect(x + 3, y + 4, 4, 3)
```

### Pixel outline / border effect
Draw the outer rect in the border color first, then the inner rect 1px smaller:
```js
// 1px black pixel border around an object
ctx.fillStyle = PALETTE.black
ctx.fillRect(x - 1, y - 1, w + 2, h + 2)
ctx.fillStyle = mainColor
ctx.fillRect(x, y, w, h)
```

### Good/bad object glow border
```js
function drawObjectBorder(ctx, obj) {
  const color = obj.type === 'good' ? PALETTE.goodGlow : PALETTE.badTint
  const pad = 2
  ctx.fillStyle = color
  ctx.fillRect(obj.x - pad, obj.y - pad, obj.objDef.size.w + pad*2, obj.objDef.size.h + pad*2)
}
```

### Simulating curves / diagonals
You can't draw curves, but you can fake them with staggered rectangles:

**Pixel circle (r=4):**
```
  ##
 ####
######
######
 ####
  ##
```
Each row is one fillRect call with increasing/decreasing width and an x offset.

**Pixel diagonal:**
```js
// 45° line going down-right
for (let i = 0; i < length; i++) {
  ctx.fillRect(x + i, y + i, 1, 1)
}
```

---

## drawFrame structure

`renderer.js` must export one function. Everything else is internal:

```js
// renderer.js
import { PALETTE } from '../data/pups.js'

export function drawFrame(ctx, state) {
  ctx.clearRect(0, 0, 320, 480)
  drawBackground(ctx, state.pup)
  drawObjects(ctx, state.objects)
  drawEffects(ctx, state.effects)
  drawPup(ctx, state.pup)
  // HUD is drawn in HTML, not canvas — do NOT draw HUD here
}
```

Keep each sub-function focused on one thing. No function over ~60 lines.

---

## Background drawing

Each pup has `sceneColors` in `pups.js`. Use them — don't hardcode scene colors.

```js
function drawBackground(ctx, pup) {
  const { sky, ground, accent } = pup.sceneColors

  // Sky fills top 80% of canvas
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, 320, 380)

  // Ground strip at bottom
  ctx.fillStyle = ground
  ctx.fillRect(0, 380, 320, 100)

  // Pixel decorations (3–4 simple elements)
  // Examples: pixel clouds, pixel trees, pixel buildings
  // All using fillRect — see references/backgrounds.md
}
```

### Pixel cloud example
```js
function drawCloud(ctx, x, y) {
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(x + 4, y,     8, 4)   // top bump
  ctx.fillRect(x,     y + 4, 16, 6)  // wide middle
  ctx.fillRect(x + 2, y + 10, 12, 2) // bottom taper
}
```

---

## Pup sprite drawing

Pup stands at bottom-center. Position: x = 320/2 - 12, y = 380.
Size target: 24×32 canvas units.

Structure (Chase example — adapt colors from pup.color):
```js
function drawPup(ctx, pup) {
  const x = 320/2 - 12
  const y = 350
  const c = pup.color
  const dark = pup.colorDark

  // Hat / ears
  ctx.fillStyle = c
  ctx.fillRect(x + 2, y - 4, 20, 4)   // hat brim
  ctx.fillRect(x + 6, y - 8, 12, 4)   // hat top

  // Head
  ctx.fillStyle = pup.snoutColor
  ctx.fillRect(x + 4, y, 16, 14)      // head block

  // Eyes (2×2 black squares)
  ctx.fillStyle = PALETTE.black
  ctx.fillRect(x + 6,  y + 3, 2, 2)
  ctx.fillRect(x + 16, y + 3, 2, 2)

  // Snout
  ctx.fillStyle = pup.snoutColor
  ctx.fillRect(x + 7, y + 7, 10, 6)

  // Nose
  ctx.fillStyle = PALETTE.black
  ctx.fillRect(x + 10, y + 7, 4, 2)

  // Body
  ctx.fillStyle = c
  ctx.fillRect(x + 2, y + 14, 20, 14)

  // Badge (centered on body)
  ctx.fillStyle = pup.badgeColor
  ctx.fillRect(x + 9, y + 17, 6, 6)

  // Legs (2 blocks)
  ctx.fillStyle = dark
  ctx.fillRect(x + 4,  y + 28, 6, 6)
  ctx.fillRect(x + 14, y + 28, 6, 6)
}
```

---

## Effect drawing

Effects are stored in `state.effects` as `{ type, x, y, age, maxAge, color }`.
Age goes 0 → maxAge. Use `age/maxAge` as a 0→1 progress value.

### Pop effect (good catch)
```js
function drawPopEffect(ctx, effect) {
  const progress = effect.age / effect.maxAge
  const size = Math.floor(progress * 16)  // grows
  const opacity = 1 - progress            // fades

  ctx.globalAlpha = opacity
  ctx.fillStyle = PALETTE.goodGlow
  // Ring of 4 corner squares flying outward
  const spread = Math.floor(progress * 12)
  ctx.fillRect(effect.x - spread,     effect.y - spread,     4, 4)
  ctx.fillRect(effect.x + spread - 4, effect.y - spread,     4, 4)
  ctx.fillRect(effect.x - spread,     effect.y + spread - 4, 4, 4)
  ctx.fillRect(effect.x + spread - 4, effect.y + spread - 4, 4, 4)
  ctx.globalAlpha = 1
}
```

### Tool beam effect (Chase shockwave example)
```js
function drawShockwave(ctx, effect) {
  const progress = effect.age / effect.maxAge
  const radius = Math.floor(progress * 20)
  const opacity = 1 - progress

  ctx.globalAlpha = opacity
  ctx.fillStyle = effect.color
  // Expanding pixel ring — draw as 4 sides of a square
  ctx.fillRect(effect.x - radius, effect.y - radius, radius * 2, 2) // top
  ctx.fillRect(effect.x - radius, effect.y + radius, radius * 2, 2) // bottom
  ctx.fillRect(effect.x - radius, effect.y - radius, 2, radius * 2) // left
  ctx.fillRect(effect.x + radius, effect.y - radius, 2, radius * 2) // right
  ctx.globalAlpha = 1
}
```

### Ripple effect (miss)
```js
function drawRipple(ctx, effect) {
  const progress = effect.age / effect.maxAge
  const size = Math.floor(progress * 8)
  ctx.globalAlpha = 1 - progress
  ctx.fillStyle = PALETTE.white
  ctx.fillRect(effect.x - size, effect.y - 1, size * 2, 2)  // horizontal
  ctx.fillRect(effect.x - 1, effect.y - size, 2, size * 2)  // vertical
  ctx.globalAlpha = 1
}
```

---

## Object drawing dispatch

```js
function drawObjects(ctx, objects) {
  objects.forEach(obj => {
    // Draw glow border first (behind the object)
    drawObjectBorder(ctx, obj)
    // Then draw the object on top
    drawObject(ctx, obj)
    // Then label above it
    drawObjectLabel(ctx, obj)
  })
}

function drawObject(ctx, obj) {
  const { x, y, objDef } = obj
  // Dispatch to per-object draw function
  const drawFn = DRAW_FUNCTIONS[obj.objDef.id]
  if (drawFn) {
    drawFn(ctx, x, y)
  } else {
    drawFallback(ctx, x, y, objDef)
  }
}

// Fallback: draw a colored rectangle with the object's base color
function drawFallback(ctx, x, y, objDef) {
  ctx.fillStyle = objDef.baseColor
  ctx.fillRect(x, y, objDef.size.w, objDef.size.h)
  ctx.fillStyle = objDef.accentColor
  ctx.fillRect(x + 2, y + 2, objDef.size.w - 4, 3) // accent stripe
}
```

Build `DRAW_FUNCTIONS` as an object mapping object id → draw function.
Start with the fallback working for all objects, then replace with
proper pixel art functions one at a time.

---

## Object label drawing

Small label above each object ("Help!", "Meow!" etc.) using Press Start 2P:
```js
function drawObjectLabel(ctx, obj) {
  ctx.font = '4px "Press Start 2P"'  // tiny pixel font
  ctx.fillStyle = PALETTE.white
  ctx.textAlign = 'center'
  // Black shadow 1px below for readability
  ctx.fillStyle = PALETTE.black
  ctx.fillText(obj.objDef.label, obj.x + obj.objDef.size.w/2, obj.y - 2)
  ctx.fillStyle = PALETTE.white
  ctx.fillText(obj.objDef.label, obj.x + obj.objDef.size.w/2, obj.y - 3)
}
```

---

## Performance rules

1. **No ctx.save()/ctx.restore() inside the main loop** unless you're applying
   globalAlpha or transforms that must be scoped. They're expensive at 60fps.
2. **Clear the full canvas once per frame** at the start of drawFrame — not per object.
3. **No canvas resizing in the loop** — size is set once on mount.
4. **Batch same-color fillRects** — set fillStyle once, call fillRect multiple times:
   ```js
   // Good
   ctx.fillStyle = PALETTE.black
   ctx.fillRect(x+6, y+3, 2, 2)
   ctx.fillRect(x+16, y+3, 2, 2)

   // Bad — unnecessary fillStyle reassignment
   ctx.fillStyle = PALETTE.black
   ctx.fillRect(x+6, y+3, 2, 2)
   ctx.fillStyle = PALETTE.black  // redundant
   ctx.fillRect(x+16, y+3, 2, 2)
   ```

---

## See also

- `references/backgrounds.md` — per-scene background drawing code for all 6 scenes
- `references/objects.md` — complete pixel art drawing code for all 30 objects
- `src/data/objects.js` — object definitions with `drawHint` for each object
- `src/data/pups.js` — pup configs including sceneColors and toolColor
