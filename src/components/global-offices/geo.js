import * as THREE from 'three'

export const DEG2RAD = Math.PI / 180

// Standard three-globe lat/lng → 3D mapping (matches equirectangular textures
// whose u = (lng+180)/360), so land dots and markers share one coordinate frame.
export function latLngToVector3(lat, lng, radius = 1) {
  const phi = (90 - lat) * DEG2RAD
  const theta = (lng + 180) * DEG2RAD
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  )
}

// Sample a land mask (white ocean / black land) on an evenly spread Fibonacci
// set of lat/lng points; keep the ones over land → Float32Array of xyz.
export function buildLandDots(imgData, count, radius) {
  const { data, width, height } = imgData
  const out = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const lat = Math.asin(Math.max(-1, Math.min(1, y))) / DEG2RAD
    let lng = ((i * golden) % (2 * Math.PI)) / DEG2RAD
    if (lng > 180) lng -= 360
    const u = (lng + 180) / 360
    const v = (90 - lat) / 180
    const px = Math.min(width - 1, Math.max(0, Math.floor(u * width)))
    const py = Math.min(height - 1, Math.max(0, Math.floor(v * height)))
    const r = data[(py * width + px) * 4]   // red channel; land is dark
    if (r < 110) {
      const p = latLngToVector3(lat, lng, radius)
      out.push(p.x, p.y, p.z)
    }
  }
  return new Float32Array(out)
}

// Soft round sprite used for the land dots and marker glow.
export function circleTexture(color = '#ffffff') {
  const s = 64
  const cv = document.createElement('canvas')
  cv.width = cv.height = s
  const ctx = cv.getContext('2d')
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2)
  g.addColorStop(0, color)
  g.addColorStop(0.55, color)
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(s / 2, s / 2, s / 2, 0, Math.PI * 2)
  ctx.fill()
  const tex = new THREE.CanvasTexture(cv)
  tex.needsUpdate = true
  return tex
}
