// All drawing via ctx.fillRect() — no arc(), no curves, no images.
// Canvas internal resolution: 320 × 480.
// obj.x / obj.y are CENTER coordinates of falling objects.

import { PALETTE } from '../data/pups.js'

const W = 320
const H = 480

// ─── Main entry ─────────────────────────────────────────────────────────────

export function drawFrame(ctx, state) {
  ctx.clearRect(0, 0, W, H)
  drawBackground(ctx, state.pup)
  state.objects.forEach(obj => drawObject(ctx, obj))
  drawPup(ctx, state.pup, W, H)
  if (state.pupToolActive && state.toolTarget) {
    drawToolBeam(ctx, state.pup, state.toolTarget)
  }
  state.effects.forEach(e => drawEffect(ctx, e))
}

// ─── Background ─────────────────────────────────────────────────────────────

export function drawBackground(ctx, pup) {
  // Sky
  ctx.fillStyle = pup.sceneColors.sky
  ctx.fillRect(0, 0, W, H - 34)

  // Ground strip
  ctx.fillStyle = pup.sceneColors.ground
  ctx.fillRect(0, H - 34, W, 34)

  // Ground edge line
  ctx.fillStyle = PALETTE.border
  ctx.fillRect(0, H - 34, W, 2)

  drawSceneDecorations(ctx, pup)
}

function drawSceneDecorations(ctx, pup) {
  switch (pup.scene) {
    case 'city':    drawCity(ctx);         break
    case 'forest':  drawForest(ctx);       break
    case 'construction': drawConstruction(ctx); break
    case 'beach':   drawBeach(ctx);        break
    case 'ocean':   drawOcean(ctx);        break
    case 'sky':     drawSky(ctx);          break
  }
}

function drawCity(ctx) {
  // Background buildings — simple pixel rectangles
  const buildings = [
    { x: 10,  y: H - 90,  w: 28, h: 56, c: '#445566' },
    { x: 50,  y: H - 70,  w: 22, h: 36, c: '#334455' },
    { x: 240, y: H - 85,  w: 32, h: 51, c: '#445566' },
    { x: 280, y: H - 65,  w: 26, h: 31, c: '#334455' },
  ]
  buildings.forEach(b => {
    ctx.fillStyle = b.c
    ctx.fillRect(b.x, b.y, b.w, b.h)
    // Windows: 2 rows of 3x3 squares
    ctx.fillStyle = '#FFEE88'
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 2; col++) {
        ctx.fillRect(b.x + 4 + col * 10, b.y + 4 + row * 10, 4, 4)
      }
    }
  })
}

function drawForest(ctx) {
  const trees = [{ x: 20 }, { x: 55 }, { x: 248 }, { x: 278 }]
  trees.forEach(t => {
    // Trunk
    ctx.fillStyle = '#8B4513'
    ctx.fillRect(t.x + 6, H - 60, 8, 28)
    // Foliage blocks
    ctx.fillStyle = '#2E7D32'
    ctx.fillRect(t.x, H - 88, 20, 14)
    ctx.fillRect(t.x + 2, H - 100, 16, 14)
    ctx.fillRect(t.x + 4, H - 110, 12, 12)
    // Lighter accent
    ctx.fillStyle = '#4CAF50'
    ctx.fillRect(t.x + 6, H - 106, 6, 6)
  })
}

function drawConstruction(ctx) {
  // Scaffolding poles
  ctx.fillStyle = '#888888'
  ctx.fillRect(18, H - 90, 4, 56)
  ctx.fillRect(42, H - 90, 4, 56)
  ctx.fillRect(260, H - 80, 4, 46)
  // Horizontal bars
  ctx.fillStyle = '#666666'
  ctx.fillRect(18, H - 60, 28, 4)
  ctx.fillRect(18, H - 80, 28, 4)
  // Concrete barrier on ground
  ctx.fillStyle = '#AAAAAA'
  ctx.fillRect(80, H - 40, 40, 6)
  ctx.fillRect(180, H - 40, 40, 6)
}

function drawBeach(ctx) {
  // Ocean horizon
  ctx.fillStyle = '#1E90FF'
  ctx.fillRect(0, H - 90, W, 56)
  // Wave stripes
  ctx.fillStyle = '#63B3ED'
  for (let x = 0; x < W; x += 20) {
    ctx.fillRect(x, H - 50, 10, 2)
  }
  // Sand bumps / shells
  ctx.fillStyle = '#E8C98A'
  ctx.fillRect(30, H - 36, 8, 4)
  ctx.fillRect(140, H - 36, 6, 4)
  ctx.fillRect(260, H - 36, 8, 4)
}

function drawOcean(ctx) {
  // Deep ocean fills ground area
  ctx.fillStyle = '#1565C0'
  ctx.fillRect(0, H - 34, W, 34)
  // Wave rows
  ctx.fillStyle = '#42A5F5'
  for (let x = 0; x < W; x += 24) {
    ctx.fillRect(x, H - 20, 14, 4)
  }
  ctx.fillStyle = '#90CAF9'
  for (let x = 12; x < W; x += 24) {
    ctx.fillRect(x, H - 10, 10, 2)
  }
}

function drawSky(ctx) {
  // Fluffy pixel clouds
  const clouds = [{ x: 30, y: 60 }, { x: 190, y: 40 }, { x: 110, y: 100 }]
  clouds.forEach(c => {
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(c.x, c.y, 30, 8)
    ctx.fillRect(c.x + 4, c.y - 6, 22, 8)
    ctx.fillRect(c.x + 8, c.y - 10, 14, 6)
  })
  // Sun
  ctx.fillStyle = '#FFD700'
  ctx.fillRect(270, 20, 16, 16)
  ctx.fillRect(266, 24, 24, 8)
  ctx.fillRect(274, 16, 8, 24)
}

// ─── Objects ─────────────────────────────────────────────────────────────────

export function drawObject(ctx, obj) {
  const { x, y, objDef } = obj
  const ox = Math.round(x - objDef.size.w / 2)
  const oy = Math.round(y - objDef.size.h / 2)

  ctx.save()
  ctx.translate(ox, oy)
  drawObjectShape(ctx, objDef)
  ctx.restore()

  drawHitGlow(ctx, obj)
}

export function drawHitGlow(ctx, obj) {
  const { x, y, type, objDef } = obj
  const hw = objDef.size.w / 2 + 3
  const hh = objDef.size.h / 2 + 3
  ctx.fillStyle = type === 'good' ? PALETTE.goodGlow : PALETTE.badTint
  // Top / bottom bars
  ctx.fillRect(Math.round(x - hw), Math.round(y - hh), hw * 2, 2)
  ctx.fillRect(Math.round(x - hw), Math.round(y + hh - 2), hw * 2, 2)
  // Left / right bars
  ctx.fillRect(Math.round(x - hw), Math.round(y - hh), 2, hh * 2)
  ctx.fillRect(Math.round(x + hw - 2), Math.round(y - hh), 2, hh * 2)
}

function drawObjectShape(ctx, def) {
  switch (def.id) {
    // ── Chase (city) ────────────────────────────
    case 'citizen':   drawCitizen(ctx, def);    break
    case 'kitten':    drawKitten(ctx, def);     break
    case 'puppy':     drawPuppy(ctx, def);      break
    case 'mudpuddle': drawMudpuddle(ctx, def);  break
    case 'cone':      drawCone(ctx, def);       break
    case 'boulder':   drawBoulder(ctx, def);    break
    // ── Marshall (forest) ──────────────────────
    case 'cat_tree':  drawCatTree(ctx, def);    break
    case 'bird':      drawBird(ctx, def);       break
    case 'rabbit':    drawRabbit(ctx, def);     break
    case 'smoke':     drawSmoke(ctx, def);      break
    case 'rock':      drawRock(ctx, def);       break
    case 'thorn':     drawThorn(ctx, def);      break
    // ── Rubble (construction) ──────────────────
    case 'hardhat':   drawHardhat(ctx, def);    break
    case 'toolbox':   drawToolbox(ctx, def);    break
    case 'beam':      drawBeam(ctx, def);       break
    case 'rubble_chunk': drawRubbleChunk(ctx, def); break
    // ── Rocky (beach) ──────────────────────────
    case 'can':       drawCan(ctx, def);        break
    case 'bottle':    drawBottle(ctx, def);     break
    case 'newspaper': drawNewspaper(ctx, def);  break
    case 'oil':       drawOil(ctx, def);        break
    case 'garbage':   drawGarbage(ctx, def);    break
    case 'plastic':   drawPlastic(ctx, def);    break
    // ── Zuma (ocean) ───────────────────────────
    case 'swimmer':   drawSwimmer(ctx, def);    break
    case 'dolphin':   drawDolphin(ctx, def);    break
    case 'crab':      drawCrab(ctx, def);       break
    case 'jellyfish': drawJellyfish(ctx, def);  break
    case 'shark':     drawShark(ctx, def);      break
    // ── Skye (sky) ─────────────────────────────
    case 'balloon':   drawBalloon(ctx, def);    break
    case 'kite_rescue': drawKiteRescue(ctx, def); break
    case 'stormcloud':  drawStormcloud(ctx, def); break
    case 'kite_tangle': drawKiteTangle(ctx, def); break
    case 'thunder':   drawThunder(ctx, def);    break
    default:
      ctx.fillStyle = def.baseColor
      ctx.fillRect(0, 0, def.size.w, def.size.h)
  }
}

// ── Chase objects ────────────────────────────────────────────────────────────

function drawCitizen(ctx) {
  // Head
  ctx.fillStyle = '#F5D5A0'
  ctx.fillRect(4, 0, 4, 4)
  // Body (shirt)
  ctx.fillStyle = '#4A90D9'
  ctx.fillRect(2, 4, 8, 6)
  // Arms
  ctx.fillStyle = '#F5D5A0'
  ctx.fillRect(0, 4, 2, 4)
  ctx.fillRect(10, 4, 2, 4)
  // Legs
  ctx.fillRect(2, 10, 3, 4)
  ctx.fillRect(6, 10, 3, 4)
}

function drawKitten(ctx) {
  // Body
  ctx.fillStyle = '#FFA500'
  ctx.fillRect(1, 2, 8, 6)
  // Ears (2x2 blocks at top corners)
  ctx.fillRect(0, 0, 3, 3)
  ctx.fillRect(7, 0, 3, 3)
  // Eyes
  ctx.fillStyle = '#000000'
  ctx.fillRect(2, 3, 1, 1)
  ctx.fillRect(6, 3, 1, 1)
  // Tail
  ctx.fillStyle = '#FF8800'
  ctx.fillRect(9, 4, 2, 4)
  ctx.fillRect(10, 2, 2, 3)
}

function drawPuppy(ctx) {
  // Head
  ctx.fillStyle = '#8B4513'
  ctx.fillRect(2, 0, 8, 6)
  // Floppy ear
  ctx.fillStyle = '#6B3410'
  ctx.fillRect(0, 1, 3, 4)
  // Snout
  ctx.fillStyle = '#F5D5A0'
  ctx.fillRect(4, 4, 4, 2)
  // Eye
  ctx.fillStyle = '#000000'
  ctx.fillRect(3, 2, 1, 1)
  // Body
  ctx.fillStyle = '#8B4513'
  ctx.fillRect(1, 6, 10, 5)
}

function drawMudpuddle(ctx) {
  ctx.fillStyle = '#6B4226'
  ctx.fillRect(2, 0, 12, 2)
  ctx.fillRect(0, 2, 16, 2)
  ctx.fillRect(2, 4, 12, 2)
  // Darker center strip
  ctx.fillStyle = '#4A2A14'
  ctx.fillRect(4, 2, 8, 2)
}

function drawCone(ctx) {
  const rows = [8, 6, 4, 2]
  ctx.fillStyle = '#FF6B00'
  rows.forEach((w, i) => {
    const xOff = (8 - w) / 2
    ctx.fillRect(xOff, i * 3, w, 3)
  })
  // White stripe
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(1, 3, 6, 2)
}

function drawBoulder(ctx) {
  ctx.fillStyle = '#808080'
  ctx.fillRect(0, 2, 14, 8)
  ctx.fillRect(2, 0, 10, 2)
  ctx.fillRect(2, 10, 10, 2)
  // Highlight
  ctx.fillStyle = '#AAAAAA'
  ctx.fillRect(2, 2, 4, 4)
  // Crack
  ctx.fillStyle = '#555555'
  ctx.fillRect(7, 3, 1, 5)
  ctx.fillRect(8, 5, 2, 1)
}

// ── Marshall objects ──────────────────────────────────────────────────────────

function drawCatTree(ctx) {
  // Trunk
  ctx.fillStyle = '#8B4513'
  ctx.fillRect(5, 12, 4, 8)
  // Foliage
  ctx.fillStyle = '#2E7D32'
  ctx.fillRect(0, 4, 14, 8)
  ctx.fillRect(2, 0, 10, 6)
  // Orange cat sitting in tree
  ctx.fillStyle = '#FFA500'
  ctx.fillRect(4, 5, 4, 4)
  // Cat ears
  ctx.fillRect(3, 3, 2, 3)
  ctx.fillRect(9, 3, 2, 3)
  // Cat eyes
  ctx.fillStyle = '#000000'
  ctx.fillRect(5, 6, 1, 1)
  ctx.fillRect(8, 6, 1, 1)
}

function drawBird(ctx) {
  // Body
  ctx.fillStyle = '#FFD700'
  ctx.fillRect(1, 2, 8, 5)
  // Wing above
  ctx.fillStyle = '#FFC200'
  ctx.fillRect(2, 0, 5, 3)
  // Beak
  ctx.fillStyle = '#FF6B00'
  ctx.fillRect(9, 3, 2, 2)
  // Eye
  ctx.fillStyle = '#000000'
  ctx.fillRect(7, 3, 1, 1)
  // Feet
  ctx.fillStyle = '#FF6B00'
  ctx.fillRect(3, 7, 1, 2)
  ctx.fillRect(6, 7, 1, 2)
}

function drawRabbit(ctx) {
  // Ears
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(2, 0, 2, 6)
  ctx.fillRect(6, 0, 2, 6)
  // Pink inner ear
  ctx.fillStyle = '#FFB6C1'
  ctx.fillRect(2, 1, 1, 4)
  ctx.fillRect(6, 1, 1, 4)
  // Head / body
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(1, 5, 8, 7)
  // Pink nose
  ctx.fillStyle = '#FFB6C1'
  ctx.fillRect(4, 8, 2, 1)
  // Eyes
  ctx.fillStyle = '#FF69B4'
  ctx.fillRect(2, 7, 1, 1)
  ctx.fillRect(7, 7, 1, 1)
}

function drawSmoke(ctx) {
  ctx.fillStyle = '#666666'
  ctx.fillRect(1, 8, 12, 4)
  ctx.fillStyle = '#888888'
  ctx.fillRect(2, 4, 10, 4)
  ctx.fillStyle = '#AAAAAA'
  ctx.fillRect(3, 0, 8, 4)
}

function drawRock(ctx) {
  ctx.fillStyle = '#696969'
  ctx.fillRect(1, 1, 8, 6)
  ctx.fillRect(0, 2, 10, 4)
  // Highlight corner
  ctx.fillStyle = '#909090'
  ctx.fillRect(1, 1, 3, 3)
}

function drawThorn(ctx) {
  // Stem
  ctx.fillStyle = '#228B22'
  ctx.fillRect(3, 0, 2, 12)
  // Left thorn
  ctx.fillStyle = '#FF4444'
  ctx.fillRect(0, 3, 3, 2)
  // Right thorn
  ctx.fillRect(5, 7, 3, 2)
}

// ── Rubble objects ────────────────────────────────────────────────────────────

function drawHardhat(ctx) {
  ctx.fillStyle = '#FFD700'
  // Dome (widens toward brim)
  ctx.fillRect(3, 0, 8, 2)
  ctx.fillRect(1, 2, 12, 2)
  ctx.fillRect(0, 4, 14, 2)
  // Brim
  ctx.fillRect(0, 6, 14, 2)
  // Orange stripe
  ctx.fillStyle = '#FFA500'
  ctx.fillRect(0, 4, 14, 1)
}

function drawToolbox(ctx) {
  // Handle arch
  ctx.fillStyle = '#888888'
  ctx.fillRect(2, 0, 2, 3)
  ctx.fillRect(8, 0, 2, 3)
  ctx.fillRect(3, 0, 6, 2)
  // Box
  ctx.fillStyle = '#CC0000'
  ctx.fillRect(0, 2, 12, 8)
  // Latch
  ctx.fillStyle = '#CCCCCC'
  ctx.fillRect(5, 5, 2, 2)
}

function drawBeam(ctx) {
  ctx.fillStyle = '#808080'
  ctx.fillRect(0, 0, 20, 4)
  // Darker bottom edge
  ctx.fillStyle = '#606060'
  ctx.fillRect(0, 3, 20, 1)
  // Bolt squares
  ctx.fillStyle = '#444444'
  ctx.fillRect(0, 1, 2, 2)
  ctx.fillRect(18, 1, 2, 2)
}

function drawRubbleChunk(ctx) {
  ctx.fillStyle = '#A0522D'
  ctx.fillRect(0, 0, 12, 3)
  ctx.fillStyle = '#8B4513'
  ctx.fillRect(2, 3, 8, 3)
  ctx.fillStyle = '#A0522D'
  ctx.fillRect(1, 6, 10, 3)
}

// ── Rocky objects ────────────────────────────────────────────────────────────

function drawCan(ctx) {
  ctx.fillStyle = '#C0C0C0'
  ctx.fillRect(0, 0, 6, 10)
  // Red label band
  ctx.fillStyle = '#FF0000'
  ctx.fillRect(0, 3, 6, 3)
  // Top / bottom dark strips
  ctx.fillStyle = '#888888'
  ctx.fillRect(0, 0, 6, 1)
  ctx.fillRect(0, 9, 6, 1)
}

function drawBottle(ctx) {
  ctx.fillStyle = '#90EE90'
  // Base
  ctx.fillRect(0, 6, 6, 6)
  // Shoulder
  ctx.fillRect(0, 4, 6, 2)
  // Neck
  ctx.fillRect(1, 1, 4, 3)
  // Cap
  ctx.fillStyle = '#006400'
  ctx.fillRect(1, 0, 4, 2)
}

function drawNewspaper(ctx) {
  ctx.fillStyle = '#FFFFF0'
  ctx.fillRect(0, 0, 10, 8)
  ctx.fillStyle = '#000000'
  ctx.fillRect(0, 0, 10, 1)
  ctx.fillRect(0, 7, 10, 1)
  ctx.fillRect(0, 0, 1, 8)
  ctx.fillRect(9, 0, 1, 8)
  // Text lines
  ctx.fillStyle = '#888888'
  ctx.fillRect(1, 2, 8, 1)
  ctx.fillRect(1, 4, 8, 1)
  ctx.fillRect(1, 6, 6, 1)
}

function drawOil(ctx) {
  ctx.fillStyle = '#1A1A1A'
  ctx.fillRect(2, 0, 8, 2)
  ctx.fillRect(0, 2, 12, 2)
  ctx.fillRect(2, 4, 8, 2)
  // Purple shimmer
  ctx.fillStyle = '#4B0082'
  ctx.fillRect(2, 2, 8, 1)
}

function drawGarbage(ctx) {
  ctx.fillStyle = '#556B2F'
  ctx.fillRect(0, 2, 10, 8)
  // Tied top bunches
  ctx.fillStyle = '#4A5E28'
  ctx.fillRect(2, 0, 2, 3)
  ctx.fillRect(6, 0, 2, 3)
  // Flies
  ctx.fillStyle = '#000000'
  ctx.fillRect(1, 0, 1, 1)
  ctx.fillRect(8, 0, 1, 1)
}

function drawPlastic(ctx) {
  ctx.fillStyle = '#ADD8E6'
  // Crinkled body rows
  const widths = [6, 8, 7, 8, 6]
  widths.forEach((w, i) => {
    ctx.fillRect((8 - w) / 2, 2 + i * 2, w, 2)
  })
  // Loops at top
  ctx.fillStyle = '#4169E1'
  ctx.fillRect(1, 0, 2, 4)
  ctx.fillRect(5, 0, 2, 4)
}

// ── Zuma objects ─────────────────────────────────────────────────────────────

function drawSwimmer(ctx) {
  // Head
  ctx.fillStyle = '#F5D5A0'
  ctx.fillRect(3, 0, 6, 5)
  // Waving arms
  ctx.fillRect(0, 2, 3, 2)
  ctx.fillRect(9, 0, 3, 2)
  // Swimsuit body
  ctx.fillStyle = '#FF69B4'
  ctx.fillRect(2, 5, 8, 5)
  // Legs
  ctx.fillStyle = '#F5D5A0'
  ctx.fillRect(2, 10, 3, 4)
  ctx.fillRect(7, 10, 3, 4)
}

function drawDolphin(ctx) {
  // Body
  ctx.fillStyle = '#87CEEB'
  ctx.fillRect(0, 2, 12, 5)
  // Dorsal fin
  ctx.fillRect(5, 0, 4, 4)
  // Tail
  ctx.fillRect(11, 1, 4, 2)
  ctx.fillRect(11, 5, 4, 2)
  // White belly
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(1, 5, 8, 2)
  // Eye
  ctx.fillStyle = '#000000'
  ctx.fillRect(2, 3, 1, 1)
}

function drawCrab(ctx) {
  // Body
  ctx.fillStyle = '#FF6347'
  ctx.fillRect(3, 3, 8, 5)
  // Claws
  ctx.fillStyle = '#DC143C'
  ctx.fillRect(0, 3, 3, 4)
  ctx.fillRect(11, 3, 3, 4)
  // Legs
  ctx.fillStyle = '#FF6347'
  ctx.fillRect(3, 8, 1, 3)
  ctx.fillRect(5, 8, 1, 3)
  ctx.fillRect(8, 8, 1, 3)
  ctx.fillRect(10, 8, 1, 3)
  // Eye stalks
  ctx.fillRect(4, 0, 1, 3)
  ctx.fillRect(9, 0, 1, 3)
  ctx.fillStyle = '#000000'
  ctx.fillRect(4, 0, 2, 1)
  ctx.fillRect(9, 0, 2, 1)
}

function drawJellyfish(ctx) {
  // Dome
  ctx.fillStyle = '#FF69B4'
  ctx.fillRect(2, 0, 6, 1)
  ctx.fillRect(1, 1, 8, 1)
  ctx.fillRect(0, 2, 10, 1)
  ctx.fillRect(0, 3, 10, 2)
  ctx.fillRect(1, 5, 8, 1)
  // Tentacles
  ctx.fillStyle = '#FF1493'
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(i * 2, 6, 1, 8)
  }
}

function drawShark(ctx) {
  // Body
  ctx.fillStyle = '#708090'
  ctx.fillRect(0, 2, 14, 6)
  // White belly strip
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(1, 6, 10, 2)
  // Dorsal fin
  ctx.fillStyle = '#708090'
  ctx.fillRect(6, 0, 4, 4)
  // Tail
  ctx.fillRect(12, 1, 4, 2)
  ctx.fillRect(12, 5, 4, 2)
  // Teeth
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(0, 3, 2, 2)
  ctx.fillRect(3, 3, 2, 2)
}

// ── Skye objects ─────────────────────────────────────────────────────────────

function drawBalloon(ctx) {
  const rows = [
    { y: 0,  w: 4 },
    { y: 2,  w: 8 },
    { y: 4,  w: 10 },
    { y: 6,  w: 10 },
    { y: 8,  w: 8 },
    { y: 10, w: 4 },
  ]
  ctx.fillStyle = '#FF6B6B'
  rows.forEach(r => ctx.fillRect((10 - r.w) / 2, r.y, r.w, 2))
  // Knot
  ctx.fillStyle = '#CC0000'
  ctx.fillRect(4, 12, 2, 2)
  // String
  ctx.fillStyle = '#888888'
  ctx.fillRect(4, 14, 1, 4)
}

function drawKiteRescue(ctx) {
  // Diamond kite body
  ctx.fillStyle = '#FFD700'
  const rows = [2, 4, 6, 8, 10, 12]
  rows.forEach((w, i) => ctx.fillRect((12 - w) / 2, i * 2, w, 2))
  // Orange cross lines
  ctx.fillStyle = '#FF6B00'
  ctx.fillRect(5, 0, 2, 12)
  ctx.fillRect(0, 5, 12, 2)
  // Tail
  ctx.fillStyle = '#888888'
  ctx.fillRect(5, 12, 1, 6)
}

function drawStormcloud(ctx) {
  ctx.fillStyle = '#4A4A4A'
  ctx.fillRect(2, 0, 12, 3)
  ctx.fillRect(0, 3, 16, 3)
  ctx.fillRect(1, 6, 14, 3)
  // Lightning bolt
  ctx.fillStyle = '#FFD700'
  ctx.fillRect(7, 9, 4, 3)
  ctx.fillRect(5, 12, 4, 2)
}

function drawKiteTangle(ctx) {
  ctx.fillStyle = '#8B0000'
  ctx.fillRect(0, 2, 10, 6)
  ctx.fillRect(2, 0, 6, 4)
  // String tangle
  ctx.fillStyle = '#FF0000'
  ctx.fillRect(0, 0, 2, 8)
  ctx.fillRect(8, 0, 2, 8)
  ctx.fillRect(2, 3, 6, 1)
}

function drawThunder(ctx) {
  ctx.fillStyle = '#FFD700'
  ctx.fillRect(2, 0, 6, 2)
  ctx.fillRect(0, 2, 6, 2)
  ctx.fillRect(2, 4, 6, 2)
  ctx.fillRect(0, 6, 6, 2)
  ctx.fillRect(2, 8, 4, 4)
  ctx.fillStyle = '#FFA500'
  ctx.fillRect(2, 1, 2, 1)
  ctx.fillRect(0, 3, 2, 1)
}

// ─── Pup sprite ──────────────────────────────────────────────────────────────

export function drawPup(ctx, pup, canvasW, canvasH) {
  const cx = canvasW / 2
  const cy = canvasH - 24  // center-bottom
  const x = Math.round(cx - 14)
  const y = Math.round(cy - 32)

  ctx.save()
  ctx.translate(x, y)

  // Ears
  ctx.fillStyle = pup.colorDark
  ctx.fillRect(0, 0, 6, 8)
  ctx.fillRect(22, 0, 6, 8)

  // Head
  ctx.fillStyle = pup.color
  ctx.fillRect(4, 4, 20, 12)

  // Eyes
  ctx.fillStyle = '#000000'
  ctx.fillRect(7, 8, 2, 2)
  ctx.fillRect(19, 8, 2, 2)

  // Snout
  ctx.fillStyle = pup.snoutColor
  ctx.fillRect(10, 13, 8, 4)

  // Nose
  ctx.fillStyle = '#000000'
  ctx.fillRect(13, 13, 2, 2)

  // Body
  ctx.fillStyle = pup.colorDark
  ctx.fillRect(2, 16, 24, 14)

  // Badge on chest
  ctx.fillStyle = pup.badgeColor
  ctx.fillRect(10, 18, 8, 8)
  ctx.fillStyle = pup.colorDark
  ctx.fillRect(12, 20, 4, 4)

  // Legs
  ctx.fillStyle = pup.color
  ctx.fillRect(2, 30, 8, 6)
  ctx.fillRect(18, 30, 8, 6)

  // Tail
  ctx.fillStyle = pup.color
  ctx.fillRect(26, 18, 6, 4)
  ctx.fillRect(28, 14, 4, 6)

  ctx.restore()
}

// ─── Tool beam ───────────────────────────────────────────────────────────────

function drawToolBeam(ctx, pup, target) {
  const pupX = W / 2
  const pupY = H - 30

  const dx = target.x - pupX
  const dy = target.y - pupY
  const len = Math.sqrt(dx * dx + dy * dy)
  const steps = Math.ceil(len / 4)

  ctx.fillStyle = pup.toolColor

  for (let i = 0; i < steps; i++) {
    const t = i / steps
    const bx = Math.round(pupX + dx * t)
    const by = Math.round(pupY + dy * t)
    ctx.fillRect(bx - 1, by - 1, 3, 3)
  }

  // Bright flash at tap point
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(target.x - 4, target.y - 4, 8, 8)
  ctx.fillStyle = pup.toolColor
  ctx.fillRect(target.x - 2, target.y - 2, 4, 4)
}

// ─── Effects ─────────────────────────────────────────────────────────────────

export function drawEffect(ctx, effect) {
  const progress = effect.age / effect.maxAge

  switch (effect.type) {
    case 'pop': {
      // Expanding square burst + particles
      const size = Math.round(6 + progress * 18)
      const alpha = 1 - progress
      ctx.globalAlpha = alpha
      ctx.fillStyle = effect.color
      ctx.fillRect(effect.x - size / 2, effect.y - size / 2, size, size)
      // Corner particles
      const pd = Math.round(progress * 12)
      ctx.fillRect(effect.x - pd, effect.y - pd, 3, 3)
      ctx.fillRect(effect.x + pd, effect.y - pd, 3, 3)
      ctx.fillRect(effect.x - pd, effect.y + pd, 3, 3)
      ctx.fillRect(effect.x + pd, effect.y + pd, 3, 3)
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(effect.x - 2, effect.y - 2, 4, 4)
      ctx.globalAlpha = 1
      break
    }
    case 'shake_flash': {
      const alpha = (1 - progress) * 0.6
      ctx.globalAlpha = alpha
      ctx.fillStyle = effect.color
      ctx.fillRect(0, 0, W, H)
      ctx.globalAlpha = 1
      break
    }
    default:
      break
  }
}
