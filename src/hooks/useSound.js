// useSound.js — Howler.js wrapper for all game audio.
// Claude Code: import this in App.jsx and pass sound functions as props.
// IMPORTANT: never call play() outside of a user gesture handler on first load.
// Howler handles the iOS audio unlock automatically on first interaction.

import { useRef, useCallback } from 'react'

// Sound file map — all files live in /public/sounds/
// Claude Code: if sound files don't exist yet, skip the play call gracefully.
const SOUND_FILES = {
  theme:       '/sounds/theme.mp3',
  win:         '/sounds/win.mp3',
  fanfare:     '/sounds/fanfare.mp3',
  goodCatch:   '/sounds/good_catch.mp3',
  badHit:      '/sounds/bad_hit.mp3',
  roundDone:   '/sounds/round_done.mp3',
  // Per-pup voice clips
  chase:       '/sounds/chase.mp3',
  marshall:    '/sounds/marshall.mp3',
  rubble:      '/sounds/rubble.mp3',
  rocky:       '/sounds/rocky.mp3',
  zuma:        '/sounds/zuma.mp3',
  skye:        '/sounds/skye.mp3',
}

export function useSound() {
  const soundsRef = useRef({})
  const themeRef = useRef(null)

  const loadHowler = useCallback(async () => {
    // Dynamically import Howler so it doesn't block initial render
    if (typeof window === 'undefined') return
    if (window.Howl) return  // already loaded

    // Howler loaded via CDN script tag in index.html — check it's ready
    return new Promise(resolve => {
      if (window.Howl) { resolve(); return }
      const check = setInterval(() => {
        if (window.Howl) { clearInterval(check); resolve() }
      }, 50)
    })
  }, [])

  const preload = useCallback(async () => {
    await loadHowler()
    if (!window.Howl) return

    Object.entries(SOUND_FILES).forEach(([key, src]) => {
      if (soundsRef.current[key]) return
      soundsRef.current[key] = new window.Howl({
        src: [src],
        preload: true,
        volume: key === 'theme' ? 0.3 : 0.7,
        loop: key === 'theme' || key === 'win',
        onloaderror: () => {
          // Sound file missing — replace with silent stub
          soundsRef.current[key] = { play: () => {}, stop: () => {}, pause: () => {} }
        },
      })
    })
  }, [loadHowler])

  const play = useCallback((key) => {
    const s = soundsRef.current[key]
    if (!s) return
    try { s.play() } catch { /* ignore */ }
  }, [])

  const stop = useCallback((key) => {
    const s = soundsRef.current[key]
    if (!s) return
    try { s.stop() } catch { /* ignore */ }
  }, [])

  const playTheme = useCallback(() => {
    stop('theme')
    play('theme')
  }, [play, stop])

  const stopTheme = useCallback(() => {
    stop('theme')
  }, [stop])

  const playPupVoice = useCallback((pupId) => {
    play(pupId)
  }, [play])

  const playGoodCatch = useCallback(() => play('goodCatch'), [play])
  const playBadHit = useCallback(() => play('badHit'), [play])
  const playRoundDone = useCallback(() => play('roundDone'), [play])
  const playFanfare = useCallback(() => play('fanfare'), [play])
  const playWin = useCallback(() => { stop('theme'); play('win') }, [play, stop])

  return {
    preload,
    playTheme,
    stopTheme,
    playPupVoice,
    playGoodCatch,
    playBadHit,
    playRoundDone,
    playFanfare,
    playWin,
  }
}
