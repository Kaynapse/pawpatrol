// Falling object definitions.
// Claude Code: draw each object using ctx.fillRect() only — no arc() or curves.
// Sizes are in canvas units (canvas is 320x480 internally, scaled 2x to display).
// 'good' objects get a green pixel border glow. 'bad' objects get a red border.

export const OBJECTS = {

  // ── Chase (city) ──────────────────────────────────
  citizen: {
    id: 'citizen', type: 'good', label: 'Help!',
    size: { w: 12, h: 16 },
    baseColor: '#F5D5A0', accentColor: '#4A90D9',
    // head: 4x4 tan centered. body: 8x6 blue. legs: two 2x4 tan. arms: 2x2 each side of body.
    drawHint: 'blocky person. tan head 4x4, blue shirt body 8x6, tan pants 3x4 each leg',
  },
  kitten: {
    id: 'kitten', type: 'good', label: 'Meow!',
    size: { w: 10, h: 10 },
    baseColor: '#FFA500', accentColor: '#000000',
    drawHint: 'orange square body 8x6. ear triangles as 2x2 blocks top-left and top-right. black dot eyes 1x1. striped tail 2x4 extending right',
  },
  puppy: {
    id: 'puppy', type: 'good', label: 'Woof!',
    size: { w: 12, h: 10 },
    baseColor: '#8B4513', accentColor: '#F5D5A0',
    drawHint: 'brown body 10x6. round head 8x8. floppy ear 3x4 hanging left. tan snout block 3x2',
  },
  mudpuddle: {
    id: 'mudpuddle', type: 'bad', label: 'Splat!',
    size: { w: 16, h: 6 },
    baseColor: '#6B4226', accentColor: '#8B5E3C',
    drawHint: 'flat wide puddle. 3 stacked rows: 12px wide, 16px wide, 12px wide x 2 each. darker center strip',
  },
  cone: {
    id: 'cone', type: 'bad', label: 'Bonk!',
    size: { w: 8, h: 12 },
    baseColor: '#FF6B00', accentColor: '#FFFFFF',
    drawHint: 'orange traffic cone. bottom row 8px, each row 2px narrower, white stripe band 8x2 near top',
  },
  boulder: {
    id: 'boulder', type: 'bad', label: 'Oof!',
    size: { w: 14, h: 12 },
    baseColor: '#808080', accentColor: '#A0A0A0',
    drawHint: 'grey rectangle 14x12. lighter 4x4 block top-left as highlight. dark 1px crack lines diagonally',
  },

  // ── Marshall (forest) ──────────────────────────────
  cat_tree: {
    id: 'cat_tree', type: 'good', label: 'Save me!',
    size: { w: 14, h: 20 },
    baseColor: '#8B4513', accentColor: '#FFA500',
    drawHint: 'brown trunk 4x12 centered. green leaf block 14x8 at top. orange cat 4x4 sitting inside leaf block',
  },
  bird: {
    id: 'bird', type: 'good', label: 'Tweet!',
    size: { w: 10, h: 8 },
    baseColor: '#FFD700', accentColor: '#FF6B00',
    drawHint: 'yellow body 8x6. orange beak 2x2 on right side. black eye 1x1. wing as offset 4x2 block above body',
  },
  rabbit: {
    id: 'rabbit', type: 'good', label: 'Help!',
    size: { w: 10, h: 14 },
    baseColor: '#FFFFFF', accentColor: '#FFB6C1',
    drawHint: 'white body 8x8. two tall ear blocks 2x6 at top with 2px gap. pink inner ear strips 1x4. pink nose 2x1',
  },
  smoke: {
    id: 'smoke', type: 'bad', label: 'Cough!',
    size: { w: 14, h: 12 },
    baseColor: '#888888', accentColor: '#AAAAAA',
    drawHint: '3 stacked offset grey rectangles. bottom 14x4 dark grey, middle 10x4 mid grey offset right, top 8x4 light grey offset left',
  },
  rock: {
    id: 'rock', type: 'bad', label: 'Ouch!',
    size: { w: 10, h: 8 },
    baseColor: '#696969', accentColor: '#909090',
    drawHint: 'dark grey rect 10x8. top-left 3x3 lighter highlight. missing corner pixels at all 4 corners for jagged look',
  },
  thorn: {
    id: 'thorn', type: 'bad', label: 'Poke!',
    size: { w: 8, h: 12 },
    baseColor: '#228B22', accentColor: '#FF4444',
    drawHint: 'green stem 2x10 centered. red thorn blocks 3x2 pointing left at y=3, pointing right at y=7',
  },

  // ── Rubble (construction) ──────────────────────────
  hardhat: {
    id: 'hardhat', type: 'good', label: 'Rescue!',
    size: { w: 14, h: 8 },
    baseColor: '#FFD700', accentColor: '#FFA500',
    drawHint: 'yellow hard hat. brim strip 14x2 at bottom. dome: 10x2, 12x2, 14x2 (widening toward brim). orange stripe 14x1',
  },
  toolbox: {
    id: 'toolbox', type: 'good', label: 'Got it!',
    size: { w: 12, h: 10 },
    baseColor: '#CC0000', accentColor: '#888888',
    drawHint: 'red box 12x8. grey handle arch: two 2x3 pillars at top with 4px gap, 6x2 bar connecting them. silver latch 2x2 center',
  },
  beam: {
    id: 'beam', type: 'bad', label: 'Watch out!',
    size: { w: 20, h: 4 },
    baseColor: '#808080', accentColor: '#606060',
    drawHint: 'wide flat grey bar 20x4. darker grey 1px bottom edge. 2x2 bolt squares at each end',
  },
  rubble_chunk: {
    id: 'rubble_chunk', type: 'bad', label: 'Crash!',
    size: { w: 12, h: 10 },
    baseColor: '#A0522D', accentColor: '#8B4513',
    drawHint: '3 stacked brown rectangles of different widths and offsets: 12x3 centered, 8x3 offset left, 10x3 offset right',
  },

  // ── Rocky (beach) ─────────────────────────────────
  can: {
    id: 'can', type: 'good', label: 'Recycle!',
    size: { w: 6, h: 10 },
    baseColor: '#C0C0C0', accentColor: '#FF0000',
    drawHint: 'silver can 6x10. red label band 6x3 in center. dark top strip 6x1 and bottom strip 6x1',
  },
  bottle: {
    id: 'bottle', type: 'good', label: 'Got it!',
    size: { w: 6, h: 12 },
    baseColor: '#90EE90', accentColor: '#006400',
    drawHint: 'green bottle. base 6x6, shoulder 6x2 narrowing to 4, neck 4x3, cap 4x2 dark green',
  },
  newspaper: {
    id: 'newspaper', type: 'good', label: 'Recycle!',
    size: { w: 10, h: 8 },
    baseColor: '#FFFFF0', accentColor: '#888888',
    drawHint: 'cream white rect 10x8. 4 horizontal grey stripes 10x1 representing text. dark border 1px all around',
  },
  oil: {
    id: 'oil', type: 'bad', label: 'Dirty!',
    size: { w: 12, h: 6 },
    baseColor: '#1A1A1A', accentColor: '#4B0082',
    drawHint: 'black puddle: 8x2 top, 12x2 middle, 8x2 bottom. purple shimmer stripe 8x1 across center',
  },
  garbage: {
    id: 'garbage', type: 'bad', label: 'Gross!',
    size: { w: 10, h: 10 },
    baseColor: '#556B2F', accentColor: '#8B8B00',
    drawHint: 'dark green garbage bag 10x8. tied top: two 2x2 bunched blocks at top center. two 1x1 fly dots above',
  },
  plastic: {
    id: 'plastic', type: 'bad', label: 'No!',
    size: { w: 8, h: 10 },
    baseColor: '#ADD8E6', accentColor: '#4169E1',
    drawHint: 'light blue bag. body rows of varying width (6,8,7,8,6 x 2 each) for crinkle look. two 1x4 blue loops at top',
  },

  // ── Zuma (ocean) ──────────────────────────────────
  swimmer: {
    id: 'swimmer', type: 'good', label: 'Help!',
    size: { w: 12, h: 14 },
    baseColor: '#F5D5A0', accentColor: '#FF69B4',
    drawHint: 'person in water. tan head 6x5. pink swimsuit 8x5 below. arm blocks 2x2 each side of head (waving). tan legs 3x4 each',
  },
  dolphin: {
    id: 'dolphin', type: 'good', label: 'Squeak!',
    size: { w: 14, h: 8 },
    baseColor: '#87CEEB', accentColor: '#4682B4',
    drawHint: 'light blue elongated body 12x5. dorsal fin: 4x4 block on top-center. tail: two 4x2 blocks fanned at end. white belly strip 8x2',
  },
  crab: {
    id: 'crab', type: 'good', label: 'Snap!',
    size: { w: 14, h: 10 },
    baseColor: '#FF6347', accentColor: '#DC143C',
    drawHint: 'red body 8x5 centered. two 4x3 claw blocks each side. four 1x3 leg strips below. two 1x2 eye stalk blocks above',
  },
  jellyfish: {
    id: 'jellyfish', type: 'bad', label: 'Sting!',
    size: { w: 10, h: 14 },
    baseColor: '#FF69B4', accentColor: '#FF1493',
    drawHint: 'pink dome 10x5 (rows 6,8,10,10,8 x 1). below: 5 tentacle strips 1x8 with 1px gaps between them',
  },
  shark: {
    id: 'shark', type: 'bad', label: 'Shark!',
    size: { w: 16, h: 10 },
    baseColor: '#708090', accentColor: '#FFFFFF',
    drawHint: 'grey body 14x6. white belly 10x2 at bottom. fin: 4x4 triangle block on top. front: 4 white 2x2 tooth blocks',
  },

  // ── Skye (sky) ────────────────────────────────────
  balloon: {
    id: 'balloon', type: 'good', label: 'Save it!',
    size: { w: 10, h: 16 },
    baseColor: '#FF6B6B', accentColor: '#CC0000',
    drawHint: 'red balloon. rows (top to bottom): 4x2, 8x2, 10x2, 10x2, 8x2, 4x2. dark red 2x1 knot below. string 1x4 line',
  },
  kite_rescue: {
    id: 'kite_rescue', type: 'good', label: 'Help!',
    size: { w: 12, h: 14 },
    baseColor: '#FFD700', accentColor: '#FF6B00',
    drawHint: 'yellow diamond kite. top triangle: rows 2,4,6,8,10,12 widening downward x2. orange cross lines 1x through center. 1x8 tail below',
  },
  stormcloud: {
    id: 'stormcloud', type: 'bad', label: 'Storm!',
    size: { w: 16, h: 12 },
    baseColor: '#4A4A4A', accentColor: '#FFD700',
    drawHint: 'dark grey cloud: 12x3, 16x3, 14x3 stacked with offsets. yellow lightning bolt 2x6 below cloud center',
  },
  kite_tangle: {
    id: 'kite_tangle', type: 'bad', label: 'Tangle!',
    size: { w: 10, h: 10 },
    baseColor: '#8B0000', accentColor: '#FF0000',
    drawHint: 'crumpled dark red kite. irregular rectangles overlapping. string tangle: 3 overlapping 1px lines crossing each other',
  },
  thunder: {
    id: 'thunder', type: 'bad', label: 'Zap!',
    size: { w: 8, h: 14 },
    baseColor: '#FFD700', accentColor: '#FFA500',
    drawHint: 'pixel lightning bolt. top: 8x2. step right inward: 6x2. step left outward: 8x2. bottom spike: 4x4. classic Z-bolt shape',
  },
}

// Difficulty configuration — used by engine/physics.js
export const DIFFICULTY = {
  baseSpeed: 1.2,          // canvas pixels per frame at round 1
  speedIncrement: 0.3,     // added each round
  maxSpeed: 2.8,           // hard cap
  baseMaxObjects: 2,       // max simultaneous falling objects at round 1
  objectIncrement: 1,      // +1 per round
  maxObjects: 5,           // hard cap
  spawnIntervalMs: 1800,   // ms between object spawns at round 1
  spawnIntervalMin: 900,   // minimum spawn interval
  rescueTarget: 8,         // number of good catches to complete a round
  totalRounds: 5,          // rounds before win screen
}
