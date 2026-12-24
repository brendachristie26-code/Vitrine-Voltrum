import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { TOTAL_DEPTH } from '../data/sections'

// A cena já tem ~18 pointLight fixas (Scene.jsx) + o culling por proximidade das
// runas (lição aprendida hoje: luz/texto demais ao mesmo tempo trava a cena). Cada
// tocha sempre mostra a chama (barata), mas só acende a própria pointLight quando o
// avatar está perto — evita somar mais ~12 luzes simultâneas às que já existem.
const LIGHT_RANGE = 16

// Torches: tochas acesas ao longo do percurso — pedido da Christie pra dar mais vida
// ao mundo ("coloca seu lá, umas tochas, implementa o mundo"). Mesma linguagem visual
// do resto do santuário: haste de pedra escura (ExtrudeGeometry, não primitiva lisa),
// chama de verdade (meshStandardMaterial com emissive, igual Guardian.jsx — nunca
// a prop inválida em <Text> que travava a cena antes) e luz pontual pulsante.

function seeded(i) {
  const x = Math.sin(i * 41.17) * 9821.7
  return x - Math.floor(x)
}

// perfil de haste: base levemente mais larga que o topo, cantos quebrados — pedra
// lascada, não poste de sinalização
function postShape() {
  const s = new THREE.Shape()
  s.moveTo(-0.14, 0)
  s.lineTo(0.14, 0)
  s.lineTo(0.1, 1.9)
  s.lineTo(0.16, 2.05)
  s.lineTo(-0.16, 2.05)
  s.lineTo(-0.1, 1.9)
  s.closePath()
  return s
}
const POST_GEOMETRY = new THREE.ExtrudeGeometry(postShape(), {
  depth: 0.2,
  bevelEnabled: true,
  bevelThickness: 0.02,
  bevelSize: 0.02,
  bevelSegments: 1,
  curveSegments: 1,
})
POST_GEOMETRY.center()
POST_GEOMETRY.translate(0, 1.0, 0)

const BOWL_GEOMETRY = new THREE.CylinderGeometry(0.22, 0.14, 0.22, 8, 1, true)
const FLAME_GEOMETRY = new THREE.ConeGeometry(0.16, 0.45, 7)

// Tochas ficam perto o bastante do caminho pra ler como marco físico, não decoração
// de fundo — intercaladas nos dois lados, espaçamento parecido com o das pedra-runa.
const TORCHES = Array.from({ length: Math.ceil(TOTAL_DEPTH / 18) + 1 }, (_, i) => ({
  key: i,
  z: 4 - i * 18,
  side: i % 2 === 0 ? -1 : 1,
}))

function Torch({ z, side, seed, posRef }) {
  const flameRef = useRef()
  const lightRef = useRef()
  const x = side * (5.6 + seeded(seed * 3.1) * 0.6)
  const phase = seed * Math.PI * 2
  const [lit, setLit] = useState(false)
  const wasLit = useRef(false)

  useFrame(({ clock }) => {
    const avatarZ = posRef?.current?.z ?? 0
    const isLit = Math.abs(avatarZ - z) < LIGHT_RANGE
    if (isLit !== wasLit.current) {
      wasLit.current = isLit
      setLit(isLit)
    }
    const t = clock.getElapsedTime()
    const flicker = 0.75 + Math.sin(t * 9 + phase) * 0.15 + Math.sin(t * 23 + phase * 2) * 0.1
    if (flameRef.current) {
      flameRef.current.scale.y = 0.85 + flicker * 0.3
      flameRef.current.material.emissiveIntensity = 1.6 + flicker * 1.1
    }
    if (isLit && lightRef.current) {
      lightRef.current.intensity = 1.6 + flicker * 1.2
    }
  })

  return (
    <group position={[x, -8.6, z]}>
      <mesh geometry={POST_GEOMETRY}>
        <meshStandardMaterial color="#17120f" roughness={0.9} metalness={0.08} />
      </mesh>
      <mesh position={[0, 2.05, 0]} geometry={BOWL_GEOMETRY}>
        <meshStandardMaterial color="#2a1c14" roughness={0.8} metalness={0.2} side={THREE.DoubleSide} />
      </mesh>
      {/* chama sempre visível (barata, sem luz própria) — só a pointLight abaixo é
          condicional, porque luz dinâmica é o item caro, não a geometria da chama */}
      <mesh ref={flameRef} position={[0, 2.28, 0]} geometry={FLAME_GEOMETRY}>
        <meshStandardMaterial
          color="#FF7A3C"
          emissive="#FF5A1E"
          emissiveIntensity={2}
          toneMapped={false}
          transparent
          opacity={0.92}
        />
      </mesh>
      {lit && (
        <pointLight ref={lightRef} position={[0, 2.3, 0]} color="#FF7A3C" intensity={2} distance={9} decay={2.4} />
      )}
    </group>
  )
}

export default function Torches({ posRef }) {
  const torches = useMemo(() => TORCHES.map((t, i) => ({ ...t, seed: i * 2.17 })), [])
  return (
    <group>
      {torches.map((t) => (
        <Torch key={t.key} z={t.z} side={t.side} seed={t.seed} posRef={posRef} />
      ))}
    </group>
  )
}
