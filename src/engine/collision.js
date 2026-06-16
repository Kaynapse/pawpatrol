// Hit detection — generous zones for 4-year-old fingers.
// obj.x / obj.y are the center coordinates of each falling object.

export function checkHits(objects, tapX, tapY) {
  return objects.filter(obj =>
    Math.abs(obj.x - tapX) < 40 && Math.abs(obj.y - tapY) < 60
  )
}
