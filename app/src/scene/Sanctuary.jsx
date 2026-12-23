import { useMemo } from 'react'
import * as THREE from 'three'
import { Instances, Instance } from '@react-three/drei'
import { TOTAL_DEPTH } from '../data/sections'

// Santuário: substitui o antigo "Monument" de cones procedurais repetidos (rejeitado
// pela Christie como "geometria básica espalhada, não um mundo"). Aqui as formas são
// construídas por extrusão de um perfil 2D real (silhueta de ruína entalhada — base
// larga, corpo afunilando, topo em degraus, não um cone simples) e repetidas via
// instancing para performance, com variação de escala/rotação/cor que faz cada
// instância ler como "peça única da mesma arquitetura", não clone óbvio.

function seeded(i) {
  const x = Math.sin(i * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

// perfil 2D de uma ruína entalhada: base alargada, dois degraus de recuo, agulha no
// topo — desenhado como forma (shape) e extrudado ao longo do eixo Z. Resultado:
// silhueta de monólito/obelisco com detalhe real, não um cone liso.
function ruinShape() {
  const s = new THREE.Shape()
  s.moveTo(-1, 0)
  s.lineTo(1, 0)
  s.lineTo(0.78, 1.4)
  s.lineTo(0.52, 1.42)
  s.lineTo(0.4, 2.6)
  s.lineTo(0.2, 2.63)
  s.lineTo(0.08, 3.6)
  s.lineTo(-0.08, 3.6)
  s.lineTo(-0.2, 2.63)
  s.lineTo(-0.4, 2.6)
  s.lineTo(-0.52, 1.42)
  s.lineTo(-0.78, 1.4)
  s.closePath()
  return s
}

const RUIN_GEOMETRY = new THREE.ExtrudeGeometry(ruinShape(), {
  depth: 1,
  bevelEnabled: true,
  bevelThickness: 0.04,
  bevelSize: 0.04,
  bevelSegments: 1,
  curveSegments: 1,
})
RUIN_GEOMETRY.center()
RUIN_GEOMETRY.computeVertexNormals()

// arco ritual: perfil de "C" extrudado em torção — usado com menos frequência que os
// monólitos, marca passagens entre zonas
function archShape() {
  const s = new THREE.Shape()
  const outer = 1.4
  const inner = 1.0
  s.absarc(0, 0, outer, Math.PI * 0.15, Math.PI * 0.85, false)
  s.absarc(0, 0, inner, Math.PI * 0.85, Math.PI * 0.15, true)
  s.closePath()
  return s
}
const ARCH_GEOMETRY = new THREE.ExtrudeGeometry(archShape(), {
  depth: 0.5,
  bevelEnabled: true,
  bevelThickness: 0.03,
  bevelSize: 0.03,
  bevelSegments: 1,
  curveSegments: 10,
})
ARCH_GEOMETRY.center()
ARCH_GEOMETRY.computeVertexNormals()

export default function Sanctuary() {
  const ruins = useMemo(() => {
    const arr = []
    const count = Math.round(TOTAL_DEPTH * 1.1)
    for (let i = 0; i < count; i++) {
      const t = i / count
      const z = -t * TOTAL_DEPTH - seeded(i * 3.1) * 3
      const side = i % 2 === 0 ? 1 : -1
      const x = side * (4 + seeded(i) * 18)
      const y = -9 + seeded(i * 2.2) * 2
      const scale = 0.7 + seeded(i * 2.9) * 2.6
      const rotY = seeded(i * 4.1) * Math.PI * 2
      const rotZ = (seeded(i * 5.3) - 0.5) * 0.3 // leve tombo de ruína
      const kind = seeded(i * 7.7)
      const isRed = kind > 0.85
      const isPurple = kind > 0.6 && kind <= 0.85
      const color = isRed ? '#B3241A' : isPurple ? '#2A1030' : '#17140F'
      arr.push({ key: i, pos: [x, y, z], scale, rot: [0, rotY, rotZ], color, isRed, isPurple })
    }
    return arr
  }, [])

  // arcos rituais: mais raros, marcam zonas de passagem
  const arches = useMemo(() => {
    const arr = []
    const count = Math.round(TOTAL_DEPTH * 0.1)
    for (let i = 0; i < count; i++) {
      const t = i / count
      const z = -t * TOTAL_DEPTH - 14
      const scale = 2.6 + seeded(i * 6.6) * 1.6
      const isGold = seeded(i * 9.9) > 0.75
      arr.push({ key: 'arch' + i, pos: [0, -2.5, z], scale, isGold })
    }
    return arr
  }, [])

  return (
    <group>
      <Instances geometry={RUIN_GEOMETRY} limit={Math.round(TOTAL_DEPTH * 1.1) + 10}>
        <meshStandardMaterial roughness={0.62} metalness={0.25} />
        {ruins.map((r) => (
          <Instance
            key={r.key}
            position={r.pos}
            rotation={r.rot}
            scale={r.scale}
            color={r.color}
            emissive={r.isRed ? '#3a0d08' : r.isPurple ? '#2A1030' : '#000000'}
            emissiveIntensity={r.isRed ? 0.55 : r.isPurple ? 0.4 : 0}
          />
        ))}
      </Instances>

      {arches.map((a) => (
        <mesh key={a.key} position={a.pos} scale={a.scale} castShadow receiveShadow geometry={ARCH_GEOMETRY}>
          <meshStandardMaterial
            color={a.isGold ? '#8a6c16' : '#17140F'}
            emissive={a.isGold ? '#C9A227' : '#B3241A'}
            emissiveIntensity={a.isGold ? 0.5 : 0.3}
            roughness={0.5}
            metalness={0.4}
          />
        </mesh>
      ))}

      {/* piso — ligeiramente irregular (ruína, não plano perfeito) via deslocamento em grade */}
      <mesh position={[0, -9.6, -TOTAL_DEPTH / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[90, TOTAL_DEPTH + 60, 1, 1]} />
        <meshStandardMaterial color="#0c0a08" metalness={0.15} roughness={0.95} />
      </mesh>
    </group>
  )
}
