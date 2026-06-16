# Background Drawing Reference
# All 6 scene backgrounds for the PAW Patrol game.
# All drawing uses ctx.fillRect() only.
# Colors come from pup.sceneColors — never hardcode scene colors here.

## How to use
In renderer.js, call the correct background function based on pup.scene:

```js
const BG_FUNCTIONS = {
  city:         drawCityBackground,
  forest:       drawForestBackground,
  construction: drawConstructionBackground,
  beach:        drawBeachBackground,
  ocean:        drawOceanBackground,
  sky:          drawSkyBackground,
}

function drawBackground(ctx, pup) {
  const fn = BG_FUNCTIONS[pup.scene]
  if (fn) fn(ctx, pup.sceneColors)
}
```

---

## City (Chase)
```js
function drawCityBackground(ctx, colors) {
  // Sky
  ctx.fillStyle = colors.sky
  ctx.fillRect(0, 0, 320, 300)

  // Road ground
  ctx.fillStyle = colors.ground  // #555555
  ctx.fillRect(0, 300, 320, 180)

  // Road lane markings (dashed white lines)
  ctx.fillStyle = '#FFFFFF'
  for (let i = 0; i < 320; i += 30) {
    ctx.fillRect(i, 370, 18, 4)
  }

  // Buildings (pixel rectangles at varying heights)
  const buildings = [
    { x: 0,   w: 40, h: 120, color: '#7B7B8B' },
    { x: 45,  w: 30, h: 90,  color: '#6B6B7B' },
    { x: 80,  w: 50, h: 150, color: '#8B8B9B' },
    { x: 200, w: 45, h: 110, color: '#7B7B8B' },
    { x: 250, w: 35, h: 80,  color: '#6B6B7B' },
    { x: 290, w: 30, h: 130, color: '#8B8B9B' },
  ]
  buildings.forEach(b => {
    ctx.fillStyle = b.color
    ctx.fillRect(b.x, 300 - b.h, b.w, b.h)
    // Windows (2x2 yellow dots in a grid)
    ctx.fillStyle = '#FFD700'
    for (let wy = 10; wy < b.h - 10; wy += 18) {
      for (let wx = 6; wx < b.w - 6; wx += 12) {
        ctx.fillRect(b.x + wx, 300 - b.h + wy, 4, 4)
      }
    }
  })

  // Traffic cone accent (colors.accent = #FF6B00)
  ctx.fillStyle = colors.accent
  ctx.fillRect(150, 290, 4, 10)  // cone body
  ctx.fillRect(148, 298, 8, 2)   // cone base
}
```

---

## Forest (Marshall)
```js
function drawForestBackground(ctx, colors) {
  // Sky
  ctx.fillStyle = colors.sky
  ctx.fillRect(0, 0, 320, 280)

  // Grass ground
  ctx.fillStyle = colors.ground  // #4A7C3F
  ctx.fillRect(0, 280, 320, 200)

  // Pixel trees — trunk + leaf block
  const trees = [
    { x: 10,  trunkH: 60, leafW: 30, leafH: 50 },
    { x: 60,  trunkH: 80, leafW: 40, leafH: 60 },
    { x: 240, trunkH: 70, leafW: 35, leafH: 55 },
    { x: 290, trunkH: 50, leafW: 25, leafH: 40 },
  ]
  trees.forEach(t => {
    const baseY = 280
    // Trunk
    ctx.fillStyle = colors.accent  // #8B4513 brown
    ctx.fillRect(t.x + t.leafW/2 - 4, baseY - t.trunkH, 8, t.trunkH)
    // Leaf block (dark green)
    ctx.fillStyle = '#2D6A2D'
    ctx.fillRect(t.x, baseY - t.trunkH - t.leafH + 10, t.leafW, t.leafH)
    // Leaf highlight (lighter green, top-left)
    ctx.fillStyle = '#3D8A3D'
    ctx.fillRect(t.x + 4, baseY - t.trunkH - t.leafH + 14, t.leafW/2, t.leafH/3)
  })

  // Pixel bushes along ground
  ctx.fillStyle = '#3A6B30'
  for (let i = 120; i < 230; i += 30) {
    ctx.fillRect(i, 272, 20, 10)
    ctx.fillRect(i + 4, 266, 12, 8)
  }
}
```

---

## Construction (Rubble)
```js
function drawConstructionBackground(ctx, colors) {
  // Sunset sky
  ctx.fillStyle = colors.sky  // #FFA500
  ctx.fillRect(0, 0, 320, 280)

  // Dirt ground
  ctx.fillStyle = colors.ground  // #8B6914
  ctx.fillRect(0, 280, 320, 200)

  // Scaffolding structure (pixel grid of lines)
  ctx.fillStyle = colors.accent  // #666666 concrete
  // Vertical poles
  ;[60, 140, 220].forEach(px => {
    ctx.fillRect(px, 80, 4, 200)
  })
  // Horizontal cross-beams
  ;[120, 180, 240].forEach(py => {
    ctx.fillRect(60, py, 164, 3)
  })

  // Unfinished building block (right side)
  ctx.fillStyle = '#999999'
  ctx.fillRect(220, 150, 90, 130)
  ctx.fillStyle = '#777777'
  ctx.fillRect(220, 150, 90, 6)  // top edge

  // Pile of dirt/rubble at base
  ctx.fillStyle = '#A0762A'
  ctx.fillRect(30, 275, 60, 10)
  ctx.fillRect(40, 268, 40, 8)

  // Warning stripe tape (yellow/black alternating)
  for (let i = 0; i < 320; i += 16) {
    ctx.fillStyle = i % 32 === 0 ? '#FFD700' : '#000000'
    ctx.fillRect(i, 278, 16, 4)
  }
}
```

---

## Beach (Rocky)
```js
function drawBeachBackground(ctx, colors) {
  // Sky
  ctx.fillStyle = colors.sky
  ctx.fillRect(0, 0, 320, 200)

  // Ocean water
  ctx.fillStyle = colors.accent  // #1E90FF
  ctx.fillRect(0, 200, 320, 100)

  // Wave crests (lighter blue horizontal strips)
  ctx.fillStyle = '#5BB8FF'
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(0, 205 + i * 18, 320, 4)
  }

  // Sand
  ctx.fillStyle = colors.ground  // #F4D03F
  ctx.fillRect(0, 300, 320, 180)

  // Sand texture (slightly darker dots)
  ctx.fillStyle = '#D4B03F'
  for (let sx = 10; sx < 310; sx += 20) {
    for (let sy = 310; sy < 390; sy += 15) {
      ctx.fillRect(sx, sy, 3, 2)
    }
  }

  // Pixel seagull (two V shapes in sky)
  ctx.fillStyle = '#333333'
  ;[[80, 60], [200, 40]].forEach(([bx, by]) => {
    ctx.fillRect(bx,     by,   4, 2)  // left wing
    ctx.fillRect(bx + 6, by,   4, 2)  // right wing
    ctx.fillRect(bx + 4, by - 1, 2, 2) // body center
  })
}
```

---

## Ocean (Zuma)
```js
function drawOceanBackground(ctx, colors) {
  // Sky
  ctx.fillStyle = colors.sky
  ctx.fillRect(0, 0, 320, 180)

  // Deep ocean — full canvas below sky
  ctx.fillStyle = colors.ground  // #1E90FF
  ctx.fillRect(0, 180, 320, 300)

  // Lighter water layers (depth stripes)
  ctx.fillStyle = colors.accent  // #00BFFF
  ctx.fillRect(0, 180, 320, 30)
  ctx.fillStyle = '#2090EE'
  ctx.fillRect(0, 210, 320, 40)

  // Pixel waves at surface
  ctx.fillStyle = '#FFFFFF'
  for (let wx = 0; wx < 320; wx += 40) {
    ctx.fillRect(wx,      178, 16, 3)
    ctx.fillRect(wx + 20, 182, 12, 2)
  }

  // Seabed (sandy bottom strip)
  ctx.fillStyle = '#C8A830'
  ctx.fillRect(0, 440, 320, 40)

  // Seaweed on seabed
  ctx.fillStyle = '#228B22'
  ;[40, 100, 180, 260].forEach(wx => {
    for (let wh = 0; wh < 30; wh += 6) {
      ctx.fillRect(wx + (wh % 2 === 0 ? 0 : 2), 412 - wh, 4, 6)
    }
  })

  // Pixel bubbles drifting up
  ctx.fillStyle = 'rgba(255,255,255,0.6)'
  ;[[60, 350], [140, 300], [220, 380], [280, 320]].forEach(([bx, by]) => {
    ctx.fillRect(bx, by, 3, 3)
    ctx.fillRect(bx + 10, by - 20, 2, 2)
  })
}
```

---

## Sky (Skye)
```js
function drawSkyBackground(ctx, colors) {
  // Light blue sky — full canvas
  ctx.fillStyle = colors.sky  // #B3E5FC
  ctx.fillRect(0, 0, 320, 480)

  // Cloud layer at bottom (acts as "ground")
  ctx.fillStyle = colors.ground  // #FFFFFF
  ctx.fillRect(0, 380, 320, 100)
  // Cloud bumps along top of cloud layer
  ctx.fillStyle = colors.accent  // #90CAF9 slightly grey
  ;[20, 70, 130, 200, 260].forEach(cx => {
    ctx.fillRect(cx, 368, 50, 18)
    ctx.fillRect(cx + 8, 358, 34, 12)
  })

  // Floating clouds in the sky
  function drawCloud(x, y, scale = 1) {
    const s = Math.floor(scale)
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(x + 4*s, y,     8*s, 4*s)
    ctx.fillRect(x,       y+4*s, 16*s, 6*s)
    ctx.fillRect(x + 2*s, y+10*s, 12*s, 2*s)
  }
  drawCloud(20,  40, 2)
  drawCloud(200, 80, 1.5)
  drawCloud(120, 160, 1)
  drawCloud(260, 200, 2)

  // Pixel sun (top-right corner)
  ctx.fillStyle = '#FFD700'
  ctx.fillRect(270, 20, 30, 30)  // sun body
  // Sun rays as small rectangles pointing outward
  ctx.fillRect(282, 10,  6, 8)   // top
  ctx.fillRect(282, 52,  6, 8)   // bottom
  ctx.fillRect(260, 32,  8, 6)   // left
  ctx.fillRect(302, 32,  8, 6)   // right
}
```
