import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { latLngToVector3, buildLandDots, circleTexture } from './geo.js'
import OfficeMarker from './OfficeMarker.jsx'

function Globe({ offices, selectedId, onHover, onSelect, onFront, paused, reduced }) {
  const sphereRef = useRef()
  const frontRef = useRef(-2)
  const [dots, setDots] = useState(null)
  const [dragging, setDragging] = useState(false)

  const dotTex = useMemo(() => circleTexture('#eef4fb'), [])
  const dirs = useMemo(() => offices.map((o) => latLngToVector3(o.lat, o.lng, 1).normalize()), [offices])
  const positions = useMemo(() => offices.map((o) => latLngToVector3(o.lat, o.lng, 1.012)), [offices])

  // Sample the land mask once, build the dotted continents.
  useEffect(() => {
    let alive = true
    const img = new Image()
    img.onload = () => {
      const cv = document.createElement('canvas')
      cv.width = img.width; cv.height = img.height
      const ctx = cv.getContext('2d', { willReadFrequently: true })
      ctx.drawImage(img, 0, 0)
      const data = ctx.getImageData(0, 0, img.width, img.height)
      if (alive) setDots(buildLandDots(data, 24000, 1))
    }
    img.src = '/assets/world-mask.png'
    return () => { alive = false }
  }, [])

  const geom = useMemo(() => {
    if (!dots) return null
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(dots, 3))
    return g
  }, [dots])

  // Whichever office is closest to facing the camera drives the background.
  useFrame(({ camera }) => {
    const camDir = camera.position.clone().normalize()
    let best = -1, bd = 0.55
    for (let i = 0; i < dirs.length; i++) {
      const d = dirs[i].dot(camDir)
      if (d > bd) { bd = d; best = i }
    }
    if (best !== frontRef.current) {
      frontRef.current = best
      onFront(best >= 0 ? offices[best] : null)
    }
  })

  const autoRotate = !dragging && !paused && !reduced

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 2, 4]} intensity={1.05} />
      <directionalLight position={[-3, -1, -2]} intensity={0.35} color="#bcd4ff" />

      {/* base ocean sphere — also intercepts pointer so back markers aren't hoverable */}
      <mesh
        ref={sphereRef}
        onPointerOver={(e) => e.stopPropagation()}
        onPointerMove={(e) => e.stopPropagation()}
        onClick={(e) => { e.stopPropagation(); onSelect(null) }}
      >
        <sphereGeometry args={[0.985, 64, 64]} />
        <meshStandardMaterial color="#070707" roughness={0.92} metalness={0.04} />
      </mesh>

      {/* dotted continents */}
      {geom && (
        <points geometry={geom}>
          <pointsMaterial size={0.021} sizeAttenuation map={dotTex} alphaTest={0.35} transparent color="#e9eff7" depthWrite={false} />
        </points>
      )}

      {offices.map((o, i) => (
        <OfficeMarker
          key={o.id}
          office={o}
          position={positions[i]}
          color={o.flagColors[0]}
          isSelected={o.id === selectedId}
          onHover={onHover}
          onSelect={onSelect}
          occludeRef={sphereRef}
          reduced={reduced}
        />
      ))}

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.075}
        rotateSpeed={0.45}
        autoRotate={autoRotate}
        autoRotateSpeed={0.5}
        onStart={() => setDragging(true)}
        onEnd={() => setDragging(false)}
      />
    </>
  )
}

export default function InteractiveGlobe(props) {
  return (
    <Canvas camera={{ position: [0, 0, 3.4], fov: 38 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <Globe {...props} />
    </Canvas>
  )
}
