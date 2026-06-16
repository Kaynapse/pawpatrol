import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { initGame, destroyGame, handleTap } from '../engine/gameLoop.js'
import * as renderer from '../engine/renderer.js'
import * as physics from '../engine/physics.js'
import * as collision from '../engine/collision.js'
import { DIFFICULTY } from '../data/objects.js'

// One filled/empty star square for the rescue progress meter
function StarPip({ filled }) {
  return (
    <div
      style={{
        width: 10,
        height: 10,
        background: filled ? '#FFD700' : '#333355',
        border: '1px solid #2C1810',
        flexShrink: 0,
      }}
    />
  )
}

export default function GameScreen({ navigate, sound, pup }) {
  const canvasRef = useRef(null)

  // HUD state — updated by the game loop via onStateChange callback
  const [hudState, setHudState] = useState({ stars: 0, rescueCount: 0 })
  const [round, setRound] = useState(1)
  const [roundBanner, setRoundBanner] = useState(null) // null | 'GREAT RESCUE!' | etc.

  // Track previous star count so we can detect good catches for sound
  const prevStarsRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !pup) return

    initGame(
      canvas,
      pup,
      {
        onStateChange: (partialState) => {
          if (partialState.stars !== undefined && partialState.stars > prevStarsRef.current) {
            sound.playGoodCatch()
            prevStarsRef.current = partialState.stars
          }
          setHudState(prev => ({ ...prev, ...partialState }))
        },
        onRoundComplete: (completedRound) => {
          sound.playRoundDone()
          const nextRound = completedRound + 1
          setHudState(prev => ({ ...prev, rescueCount: 0 }))
          prevStarsRef.current = 0
          setRoundBanner(`ROUND ${nextRound}!`)
          setRound(nextRound)
          setTimeout(() => setRoundBanner(null), 2000)
        },
        onGameWin: () => {
          sound.playWin()
          navigate('win')
        },
        onBadHit: () => {
          sound.playBadHit()
        },
      },
      { renderer, physics, collision },
    )

    return () => destroyGame()
  }, [pup])

  const handleCanvasTap = useCallback((e) => {
    e.preventDefault()
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const clientY = e.touches ? e.touches[0].clientY : e.clientY

    // Convert CSS coords → internal canvas coords (320 × 480)
    const scaleX = 320 / rect.width
    const scaleY = 480 / rect.height
    const canvasX = (clientX - rect.left) * scaleX
    const canvasY = (clientY - rect.top) * scaleY

    handleTap(canvasX, canvasY)
  }, [])

  if (!pup) return null

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#000000',
        overflow: 'hidden',
      }}
    >
      {/* Game area — maintains 320:480 aspect ratio */}
      <div
        style={{
          position: 'relative',
          // Fill height first; constrain width to maintain 2:3 ratio
          height: '100%',
          width: 'min(100%, calc(100dvh * 320 / 480))',
          maxHeight: 'calc(100vw * 480 / 320)',
        }}
      >
        {/* Canvas — fills the game area */}
        <canvas
          ref={canvasRef}
          width={320}
          height={480}
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            imageRendering: 'pixelated',
            touchAction: 'manipulation',
            WebkitTapHighlightColor: 'transparent',
          }}
          onTouchStart={handleCanvasTap}
          onClick={handleCanvasTap}
        />

        {/* ── HUD overlay ── */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            pointerEvents: 'none',
            background: 'rgba(26,26,46,0.82)',
            padding: '6px 10px 6px',
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
          }}
        >
          {/* Row 1: pup name + round */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div
              style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: 8,
                color: pup.color,
                textShadow: '1px 1px 0 #000',
                letterSpacing: 1,
              }}
            >
              {pup.name.toUpperCase()}
            </div>
            <div
              style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: 7,
                color: '#FFFFFF',
                textShadow: '1px 1px 0 #000',
              }}
            >
              RND {round}
            </div>
          </div>

          {/* Row 2: rescue progress (8 pips) + star count */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ display: 'flex', gap: 2 }}>
              {Array.from({ length: DIFFICULTY.rescueTarget }).map((_, i) => (
                <StarPip key={i} filled={i < hudState.rescueCount} />
              ))}
            </div>
            <div
              style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: 7,
                color: '#FFD700',
                marginLeft: 6,
                textShadow: '1px 1px 0 #000',
              }}
            >
              ★ {hudState.stars}
            </div>
          </div>
        </div>

        {/* ── Round complete banner ── */}
        <AnimatePresence>
          {roundBanner && (
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.2 }}
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(26,26,46,0.75)',
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: 'clamp(12px, 4vw, 18px)',
                  color: '#FFD700',
                  textShadow: '3px 3px 0 #2C1810',
                  textAlign: 'center',
                  lineHeight: 2,
                }}
              >
                GREAT RESCUE!
                <br />
                <span style={{ color: '#FFFFFF', fontSize: '0.7em' }}>
                  {roundBanner}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Back button — bottom-left, small, semi-transparent */}
        <button
          onClick={() => { destroyGame(); navigate('pupselect') }}
          style={{
            position: 'absolute',
            bottom: 6,
            left: 6,
            background: 'rgba(0,0,0,0.5)',
            border: '1px solid #555',
            color: '#888',
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 6,
            padding: '4px 6px',
            cursor: 'pointer',
            touchAction: 'manipulation',
          }}
        >
          QUIT
        </button>
      </div>
    </div>
  )
}
