// Game loop — pure JavaScript, no React.
// Claude Code: this file owns the game state and update cycle.
// React's GameScreen.jsx holds a ref to the canvas and calls initGame/destroyGame.
// State updates that affect the HUD (stars, round) are pushed via the onStateChange callback.

import { DIFFICULTY } from '../data/objects.js'

// ─── Game state ────────────────────────────────────────────────────────────
// This is a plain object mutated every frame. Do NOT put this in React state.
const createInitialState = (pup, round = 1) => ({
  pup,
  round,
  rescueCount: 0,               // good objects caught this round
  totalStars: 0,                // cumulative across all rounds
  objects: [],                  // active falling objects: { id, type, x, y, speed, objDef, scale, opacity }
  effects: [],                  // active visual effects: { type, x, y, age, maxAge, color }
  pupToolActive: false,         // true while tool animation is playing
  toolTarget: null,             // { x, y } of last tap
  shaking: false,               // canvas shake on bad hit
  shakeAge: 0,
  spawnTimer: 0,                // ms since last object spawn
  lastTimestamp: null,
  running: false,
  paused: false,
  speed: DIFFICULTY.baseSpeed + (round - 1) * DIFFICULTY.speedIncrement,
  maxObjects: Math.min(
    DIFFICULTY.baseMaxObjects + (round - 1) * DIFFICULTY.objectIncrement,
    DIFFICULTY.maxObjects
  ),
  spawnInterval: Math.max(
    DIFFICULTY.spawnIntervalMs - (round - 1) * 150,
    DIFFICULTY.spawnIntervalMin
  ),
})

// ─── Module-level vars (not exported — internal only) ─────────────────────
let state = null
let rafId = null
let canvasRef = null
let onStateChange = null   // callback(partialState) → React updates HUD
let onRoundComplete = null // callback(round) → React shows "nice!" overlay
let onGameWin = null       // callback() → React transitions to WinScreen
let onBadHit = null        // callback() → React plays oops sound
let rendererRef = null     // set by GameScreen after importing renderer.js
let collisionRef = null    // set by GameScreen after importing collision.js
let physicsRef = null      // set by GameScreen after importing physics.js

// ─── Public API ───────────────────────────────────────────────────────────

/**
 * Call from GameScreen.jsx on mount.
 * @param {HTMLCanvasElement} canvas
 * @param {Object} pup - pup config from PUPS data
 * @param {Object} callbacks - { onStateChange, onRoundComplete, onGameWin }
 * @param {Object} modules - { renderer, physics, collision }
 */
export function initGame(canvas, pup, callbacks, modules) {
  canvasRef = canvas
  onStateChange = callbacks.onStateChange
  onRoundComplete = callbacks.onRoundComplete
  onGameWin = callbacks.onGameWin
  onBadHit = callbacks.onBadHit ?? null
  rendererRef = modules.renderer
  physicsRef = modules.physics
  collisionRef = modules.collision

  state = createInitialState(pup, 1)
  state.running = true
  state.lastTimestamp = performance.now()

  rafId = requestAnimationFrame(loop)
}

/**
 * Call from GameScreen.jsx on unmount.
 */
export function destroyGame() {
  if (rafId) cancelAnimationFrame(rafId)
  rafId = null
  state = null
  canvasRef = null
}

/**
 * Called by GameScreen.jsx on tap/click.
 * tapX and tapY must be in canvas coordinate space (0-320, 0-480).
 */
export function handleTap(tapX, tapY) {
  if (!state || !state.running || state.paused) return

  // Activate tool effect
  state.pupToolActive = true
  state.toolTarget = { x: tapX, y: tapY }

  // Add tool effect visual
  state.effects.push({
    type: state.pup.toolEffect,
    x: tapX,
    y: tapY,
    age: 0,
    maxAge: 20,  // frames
    color: state.pup.toolColor,
  })

  // Check for hits
  const hits = collisionRef.checkHits(state.objects, tapX, tapY)

  hits.forEach(obj => {
    if (obj.type === 'good') {
      // Rescue success
      state.rescueCount++
      state.totalStars++
      // Pop effect
      state.effects.push({ type: 'pop', x: obj.x, y: obj.y, age: 0, maxAge: 15, color: '#90EE90' })
      // Remove object
      state.objects = state.objects.filter(o => o.id !== obj.id)
      // Notify React HUD
      onStateChange({ stars: state.totalStars, rescueCount: state.rescueCount })
    } else if (obj.type === 'bad') {
      // Hazard hit
      state.shaking = true
      state.shakeAge = 0
      state.effects.push({ type: 'shake_flash', x: obj.x, y: obj.y, age: 0, maxAge: 10, color: '#FF6B6B' })
      // Remove hazard (it still feels satisfying to "zap" it)
      state.objects = state.objects.filter(o => o.id !== obj.id)
      if (onBadHit) onBadHit()
    }
  })

  // Check round completion
  if (state.rescueCount >= DIFFICULTY.rescueTarget) {
    completeRound()
  }
}

// ─── Private: frame loop ─────────────────────────────────────────────────

function loop(timestamp) {
  if (!state || !state.running) return

  const dt = timestamp - (state.lastTimestamp || timestamp)
  state.lastTimestamp = timestamp

  update(dt)
  draw()

  rafId = requestAnimationFrame(loop)
}

function update(dt) {
  // Spawn objects
  state.spawnTimer += dt
  if (state.spawnTimer >= state.spawnInterval && state.objects.length < state.maxObjects) {
    const newObj = physicsRef.spawnObject(state.pup, state.speed)
    if (newObj) state.objects.push(newObj)
    state.spawnTimer = 0
  }

  // Move objects downward
  state.objects = state.objects
    .map(obj => ({ ...obj, y: obj.y + obj.speed }))
    .filter(obj => obj.y < 500)  // remove when off-screen (480 + buffer)

  // Age effects
  state.effects = state.effects
    .map(e => ({ ...e, age: e.age + 1 }))
    .filter(e => e.age < e.maxAge)

  // Shake timer
  if (state.shaking) {
    state.shakeAge++
    if (state.shakeAge > 18) {  // ~300ms at 60fps
      state.shaking = false
      state.shakeAge = 0
    }
  }
}

function draw() {
  if (!canvasRef || !rendererRef) return
  const ctx = canvasRef.getContext('2d')

  // Apply shake offset
  let shakeX = 0
  if (state.shaking) {
    shakeX = state.shakeAge % 4 < 2 ? 4 : -4
  }

  ctx.save()
  ctx.translate(shakeX, 0)

  rendererRef.drawFrame(ctx, state)

  ctx.restore()
}

function completeRound() {
  state.running = false

  onRoundComplete(state.round)

  if (state.round >= DIFFICULTY.totalRounds) {
    setTimeout(() => onGameWin(), 1500)
  } else {
    // Advance to next round after a short delay (React shows overlay during this)
    setTimeout(() => {
      const nextRound = state.round + 1
      const prevStars = state.totalStars
      state = createInitialState(state.pup, nextRound)
      state.totalStars = prevStars
      state.running = true
      state.lastTimestamp = performance.now()
      rafId = requestAnimationFrame(loop)
    }, 2000)
  }
}

// Export state getter for React to read (read-only)
export function getState() {
  return state
}
