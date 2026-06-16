import { useState, useEffect } from 'react'
import { useSound } from './hooks/useSound.js'
import TitleScreen from './components/TitleScreen.jsx'
import PupSelectScreen from './components/PupSelectScreen.jsx'
import GameScreen from './components/GameScreen.jsx'

// Win screen — Session 6
function WinScreenPlaceholder({ navigate, selectedPup }) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center gap-6"
      style={{ background: '#1A1A2E' }}
    >
      <div style={{ fontFamily: "'Press Start 2P', monospace", color: '#FFD700', fontSize: 16, textAlign: 'center', textShadow: '3px 3px 0 #2C1810' }}>
        YOU DID IT!
      </div>
      <div style={{ fontFamily: "'Press Start 2P', monospace", color: '#FFFFFF', fontSize: 8, textAlign: 'center' }}>
        (Win screen — Session 6)
      </div>
      <button
        onClick={() => navigate('pupselect')}
        style={{
          fontFamily: "'Press Start 2P', monospace",
          background: '#FFD700',
          color: '#2C1810',
          border: '2px solid #2C1810',
          padding: '10px 20px',
          fontSize: 9,
          cursor: 'pointer',
        }}
      >
        PLAY AGAIN
      </button>
    </div>
  )
}

export default function App() {
  const [screen, setScreen] = useState('title')
  const [selectedPup, setSelectedPup] = useState(null)
  const sound = useSound()

  // Preload audio files on mount (no audio plays yet — safe for iOS)
  useEffect(() => {
    sound.preload()
  }, [])

  const navigate = (to, data = {}) => {
    if (data.pup) setSelectedPup(data.pup)
    setScreen(to)
  }

  return (
    <div className="w-full h-full">
      {screen === 'title' && (
        <TitleScreen navigate={navigate} sound={sound} />
      )}
      {screen === 'pupselect' && (
        <PupSelectScreen navigate={navigate} sound={sound} />
      )}
      {screen === 'game' && (
        <GameScreen navigate={navigate} sound={sound} pup={selectedPup} />
      )}
      {screen === 'win' && (
        <WinScreenPlaceholder navigate={navigate} selectedPup={selectedPup} />
      )}
    </div>
  )
}
