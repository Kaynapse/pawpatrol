import { OBJECTS, DIFFICULTY } from '../data/objects.js'

// Returns a new falling object for the given pup.
// x / y are center coordinates (canvas space 0–320, 0–480).
export function spawnObject(pup, speed) {
  const pool = [...pup.goodObjects, ...pup.badObjects]
  const chosenId = pool[Math.floor(Math.random() * pool.length)]
  const objDef = OBJECTS[chosenId]
  if (!objDef) return null

  const type = pup.goodObjects.includes(chosenId) ? 'good' : 'bad'
  const x = 24 + Math.random() * (296 - 24)  // keep away from very edges

  return {
    id: `${chosenId}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    type,
    x,
    y: -20,
    speed: speed ?? DIFFICULTY.baseSpeed,
    objDef,
    scale: 1,
    opacity: 1,
  }
}
