import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { PORTAL_Z } from './ExploreController'

// Portal: marca o fim do percurso narrativo do santuário. É um arco dourado grande
// (reaproveita o mesmo perfil "arch" do Sanctuary, maior e sempre dourado/reluzente)
// com um plano interno emissivo pulsante simulando a passagem — quando o avatar o
// atravessa (ver ExploreController: pos.z <= PORTAL_Z), App.jsx navega pra
// trabalhos.html. Fica sozinho numa pequena antecâmara final, sem ruínas em volta,
// pra ficar claro que é o destino, não mais um elemento repetido do cenário.

function archShape() {
  const s = new THREE.Shape()
  const outer = 1.4
  const inner = 1.0
  s.absarc(0, 0, outer, Math.PI * 0.15, Math.PI * 0.85, false)
  s.absarc(0, 0, inner, Math.PI * 0.85, Math.PI * 0.15, true)
  s.closePath()
  return s
}
const PORTAL_ARCH_GEOMETRY = new THREE.ExtrudeGeometry(archShape(), {
  depth: 0.6,
  bevelEnabled: true,
  bevelThickness: 0.04,
  bevelSize: 0.04,
  bevelSegments: 1,
  curveSegments: 16,
})
PORTAL_ARCH_GEOMETRY.center()
PORTAL_ARCH_GEOMETRY.computeVertexNormals()

export default function Portal() {
  const glowRef = useRef()

  useFrame(({ clock }) => {
    if (glowRef.current) {
      const t = clock.getElapsedTime()
      glowRef.current.material.emissiveIntensity = 1.1 + Math.sin(t * 1.6) * 0.35
    }
  })

  return (
    <group position={[0, -2.5, PORTAL_Z]}>
      <mesh scale={4.6} castShadow receiveShadow geometry={PORTAL_ARCH_GEOMETRY}>
        <meshStandardMaterial color="#8a6c16" emissive="#C9A227" emissiveIntensity={0.7} roughness={0.35} metalness={0.6} />
      </mesh>
      {/* véu interno do portal — o "vidro" luminoso que preenche o arco */}
      <mesh ref={glowRef} position={[0, 0, -0.1]}>
        <circleGeometry args={[3.6, 32]} />
        <meshStandardMaterial
          color="#1a0f00"
          emissive="#FF9A3C"
          emissiveIntensity={1.1}
          roughness={0.2}
          metalness={0}
          side={THREE.DoubleSide}
          transparent
          opacity={0.9}
        />
      </mesh>
      <pointLight position={[0, 1, 2]} color="#C9A227" intensity={5} distance={18} decay={2} />
    </group>
  )
}
