import { motion } from 'framer-motion'
import { PUPS, PUP_ORDER } from '../data/pups.js'
import { useProgress } from '../hooks/useProgress.js'

// Pixel lock icon built from divs
function LockIcon() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
      {/* Shackle */}
      <div style={{ position: 'relative', width: 18, height: 12, marginBottom: -1 }}>
        <div style={{ position: 'absolute', left: 3,  top: 0, width: 4, height: 12, background: '#CCCCCC' }} />
        <div style={{ position: 'absolute', left: 11, top: 0, width: 4, height: 12, background: '#CCCCCC' }} />
        <div style={{ position: 'absolute', left: 3,  top: 0, width: 12, height: 4, background: '#CCCCCC' }} />
      </div>
      {/* Body */}
      <div style={{ width: 22, height: 16, background: '#CCCCCC', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 6, height: 6, background: '#555555' }} />
      </div>
    </div>
  )
}

function PupCard({ pupId, onSelect, unlocked }) {
  const pup = PUPS[pupId]

  return (
    <motion.button
      whileTap={unlocked ? { scale: [1, 1.12, 0.96, 1] } : {}}
      transition={{ duration: 0.25 }}
      onClick={() => unlocked && onSelect(pupId)}
      style={{
        background: unlocked ? pup.color : pup.colorDark,
        border: '3px solid #2C1810',
        cursor: unlocked ? 'pointer' : 'default',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        padding: '16px 8px',
        position: 'relative',
        minHeight: 110,
        width: '100%',
        // Pixel-style box shadow
        boxShadow: '4px 4px 0 #2C1810',
        WebkitTapHighlightColor: 'transparent',
        touchAction: 'manipulation',
      }}
    >
      {/* Pup initial — big pixel letter as simple avatar */}
      <div
        style={{
          width: 44,
          height: 44,
          background: unlocked ? pup.colorDark : '#333333',
          border: '2px solid #2C1810',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: "'Press Start 2P', monospace",
          fontSize: 18,
          color: '#FFFFFF',
          textShadow: '2px 2px 0 #000',
          flexShrink: 0,
        }}
      >
        {pup.name[0]}
      </div>

      {/* Pup name */}
      <div
        style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: 'clamp(7px, 2.5vw, 10px)',
          color: '#FFFFFF',
          textShadow: '2px 2px 0 #2C1810',
          letterSpacing: 1,
          textAlign: 'center',
        }}
      >
        {pup.name.toUpperCase()}
      </div>

      {/* Lock overlay */}
      {!unlocked && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0,0,0,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <LockIcon />
        </div>
      )}
    </motion.button>
  )
}

export default function PupSelectScreen({ navigate, sound }) {
  const { isPupUnlocked } = useProgress()

  const handleSelect = (pupId) => {
    sound.playPupVoice(pupId)
    navigate('game', { pup: PUPS[pupId] })
  }

  return (
    <div
      className="w-full h-full flex flex-col overflow-hidden"
      style={{ background: '#1A1A2E' }}
    >
      {/* Header */}
      <div
        style={{
          padding: '20px 16px 12px',
          paddingTop: 'max(20px, env(safe-area-inset-top, 20px))',
          textAlign: 'center',
          borderBottom: '3px solid #2C1810',
          background: '#0D0D1A',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 'clamp(9px, 3vw, 13px)',
            color: '#FFD700',
            textShadow: '2px 2px 0 #2C1810',
            letterSpacing: 2,
          }}
        >
          CHOOSE YOUR PUP
        </div>
      </div>

      {/* Pup grid — scrollable if needed */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '12px',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 10,
          }}
        >
          {PUP_ORDER.map((pupId) => (
            <PupCard
              key={pupId}
              pupId={pupId}
              unlocked={isPupUnlocked(pupId)}
              onSelect={handleSelect}
            />
          ))}
        </div>
      </div>

      {/* Back button */}
      <div
        style={{
          padding: '10px 16px',
          paddingBottom: 'max(10px, env(safe-area-inset-bottom, 10px))',
          background: '#0D0D1A',
          borderTop: '3px solid #2C1810',
          flexShrink: 0,
        }}
      >
        <button
          onClick={() => navigate('title')}
          style={{
            background: 'none',
            border: '2px solid #555577',
            color: '#555577',
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 8,
            padding: '8px 16px',
            cursor: 'pointer',
            letterSpacing: 2,
            touchAction: 'manipulation',
          }}
        >
          ← BACK
        </button>
      </div>
    </div>
  )
}
