import { motion } from 'framer-motion'

// Pixel-art stars scattered across the background — fixed positions
const STARS = [
  { x: '8%',  y: '6%',  size: 4 },
  { x: '22%', y: '12%', size: 2 },
  { x: '70%', y: '5%',  size: 4 },
  { x: '88%', y: '14%', size: 2 },
  { x: '50%', y: '8%',  size: 3 },
  { x: '15%', y: '28%', size: 2 },
  { x: '82%', y: '30%', size: 4 },
  { x: '5%',  y: '55%', size: 2 },
  { x: '93%', y: '60%', size: 3 },
  { x: '38%', y: '22%', size: 2 },
]

// Pixel paw print built from fillRect-style divs
function PixelPaw() {
  const TOE = 16
  const color = '#FFD700'
  const border = '2px solid #2C1810'
  return (
    <div style={{ position: 'relative', width: 76, height: 68, margin: '0 auto' }}>
      {/* 4 toe pads */}
      <div style={{ position: 'absolute', width: TOE, height: TOE, background: color, border, top: 8,  left: 2  }} />
      <div style={{ position: 'absolute', width: TOE, height: TOE, background: color, border, top: 0,  left: 22 }} />
      <div style={{ position: 'absolute', width: TOE, height: TOE, background: color, border, top: 0,  left: 42 }} />
      <div style={{ position: 'absolute', width: TOE, height: TOE, background: color, border, top: 8,  left: 60 }} />
      {/* Main pad */}
      <div style={{ position: 'absolute', width: 66, height: 46, background: color, border, top: 22, left: 4 }} />
    </div>
  )
}

export default function TitleScreen({ navigate, sound }) {
  const handlePlay = () => {
    // Sound must start inside a user gesture for iOS compatibility
    sound.preload().then(() => sound.playTheme())
    navigate('pupselect')
  }

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden"
      style={{ background: '#1A1A2E' }}
    >
      {/* Pixel starfield */}
      {STARS.map((s, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: s.x,
            top: s.y,
            width: s.size,
            height: s.size,
            background: '#FFFFFF',
            opacity: 0.7,
          }}
        />
      ))}

      {/* Title text */}
      <div className="text-center mb-2 px-4" style={{ zIndex: 1 }}>
        <div
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 'clamp(14px, 4vw, 22px)',
            color: '#FFD700',
            textShadow: '3px 3px 0 #2C1810',
            lineHeight: 1.6,
            letterSpacing: 2,
          }}
        >
          PAW PATROL
        </div>
        <div
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 'clamp(20px, 6vw, 32px)',
            color: '#FFFFFF',
            textShadow: '3px 3px 0 #2C1810',
            marginTop: 8,
            letterSpacing: 3,
          }}
        >
          RESCUE
        </div>
      </div>

      {/* Decorative pixel divider */}
      <div className="flex gap-1 my-6" style={{ zIndex: 1 }}>
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} style={{ width: 8, height: 8, background: i % 2 === 0 ? '#FFD700' : '#E84040' }} />
        ))}
      </div>

      {/* Bouncing paw + PLAY button */}
      <motion.button
        onClick={handlePlay}
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        whileTap={{ scale: 0.92 }}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          zIndex: 1,
          padding: 16,
          minWidth: 80,
          minHeight: 80,
        }}
      >
        <PixelPaw />
        <div
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 'clamp(16px, 5vw, 24px)',
            color: '#FFD700',
            textShadow: '3px 3px 0 #2C1810',
            letterSpacing: 4,
          }}
        >
          PLAY
        </div>
      </motion.button>

      {/* Bottom tagline */}
      <div
        style={{
          position: 'absolute',
          bottom: 'max(24px, env(safe-area-inset-bottom, 24px))',
          fontFamily: "'Press Start 2P', monospace",
          fontSize: 'clamp(6px, 2vw, 9px)',
          color: '#555577',
          letterSpacing: 2,
        }}
      >
        NO JOB TOO BIG!
      </div>
    </div>
  )
}
