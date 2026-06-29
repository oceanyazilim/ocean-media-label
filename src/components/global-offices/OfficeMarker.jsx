import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, Billboard } from '@react-three/drei'

// A single office location on the globe. The marker takes the region's flag
// colour, with a white ring so even dark flags stay visible on the black globe.
export default function OfficeMarker({ office, position, color = '#FF7A4D', isSelected, onHover, onSelect, occludeRef, reduced }) {
  const haloRef = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (reduced || !haloRef.current) return
    const k = ((state.clock.elapsedTime * 0.7 + office.lat) % 1.6) / 1.6
    haloRef.current.scale.setScalar(1 + k * 2.6)
    haloRef.current.material.opacity = 0.5 * (1 - k)
  })

  const emphasized = isSelected || hovered

  return (
    <group position={position}>
      {/* generous invisible hit area */}
      <mesh
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); onHover(office); document.body.style.cursor = 'pointer' }}
        onPointerOut={(e) => { e.stopPropagation(); setHovered(false); onHover(null); document.body.style.cursor = 'auto' }}
        onClick={(e) => { e.stopPropagation(); onSelect(office) }}
      >
        <sphereGeometry args={[0.05, 12, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* soft pulsing halo in the region colour */}
      <mesh ref={haloRef}>
        <sphereGeometry args={[0.018, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.45} depthWrite={false} toneMapped={false} />
      </mesh>

      {/* white ring (always visible) + region-coloured core, billboarded to camera */}
      <Billboard>
        <mesh scale={emphasized ? 1.6 : 1}>
          <ringGeometry args={[0.016, 0.024, 32]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.95} side={2} toneMapped={false} depthWrite={false} />
        </mesh>
        <mesh scale={emphasized ? 1.6 : 1} position={[0, 0, 0.001]}>
          <circleGeometry args={[0.016, 24]} />
          <meshBasicMaterial color={color} side={2} toneMapped={false} />
        </mesh>
      </Billboard>

      {hovered && (
        <Html center occlude={occludeRef ? [occludeRef] : false} zIndexRange={[30, 0]} style={{ pointerEvents: 'none' }}>
          <div className="go-tip" style={{ '--tip': color }}>
            <b>{office.city} · {office.country}</b>
            <span className="go-tip__type">{office.type}</span>
            <span className="go-tip__desc">{office.description}</span>
          </div>
        </Html>
      )}
    </group>
  )
}
