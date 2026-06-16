// useProgress.js — localStorage read/write for game progress.
// Claude Code: import this in WinScreen and PupSelectScreen.

import { useState, useCallback } from 'react'

const STORAGE_KEY = 'pawpatrol_progress'

const DEFAULT_PROGRESS = {
  unlockedPups: ['chase'],   // Chase is always unlocked
  badgesEarned: [],
  totalStars: 0,
  lastPlayed: null,
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULT_PROGRESS }
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) }
  } catch {
    return { ...DEFAULT_PROGRESS }
  }
}

function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // Storage full or unavailable — silently fail
  }
}

export function useProgress() {
  const [progress, setProgress] = useState(loadProgress)

  const unlockPup = useCallback((pupId) => {
    setProgress(prev => {
      if (prev.unlockedPups.includes(pupId)) return prev
      const next = {
        ...prev,
        unlockedPups: [...prev.unlockedPups, pupId],
        badgesEarned: [...prev.badgesEarned, pupId],
        lastPlayed: new Date().toISOString().split('T')[0],
      }
      saveProgress(next)
      return next
    })
  }, [])

  const addStars = useCallback((count) => {
    setProgress(prev => {
      const next = { ...prev, totalStars: prev.totalStars + count, lastPlayed: new Date().toISOString().split('T')[0] }
      saveProgress(next)
      return next
    })
  }, [])

  const isPupUnlocked = useCallback((pupId) => {
    return progress.unlockedPups.includes(pupId)
  }, [progress.unlockedPups])

  const hasBadge = useCallback((pupId) => {
    return progress.badgesEarned.includes(pupId)
  }, [progress.badgesEarned])

  const resetProgress = useCallback(() => {
    const fresh = { ...DEFAULT_PROGRESS }
    saveProgress(fresh)
    setProgress(fresh)
  }, [])

  return { progress, unlockPup, addStars, isPupUnlocked, hasBadge, resetProgress }
}
