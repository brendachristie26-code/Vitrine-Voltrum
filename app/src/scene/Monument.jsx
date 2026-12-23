import { useMemo } from 'react'
import { TOTAL_DEPTH } from '../data/sections'

// Monument: a arquitetura monumental de fundo. Placas/blocos geométricos suspensos em
// profundidades e ângulos variados — não uma placa-mãe literal, não um corredor repetitivo.
// Pensado como fragmentos de uma estrutura maior que o visitante atravessa.

function seeded(i) {
  // PRNG determinístico simples (sem dependência externa) — mesma disposição sempre
  const x = Math.sin(i * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

export default function Monument() {
  const blocks = useMemo(() => {
    const arr = []
    // densidade proporcional à profundidade total, para manter o mesmo ritmo visual
    // mesmo com a profundidade maior (zonas de projeto agora bem mais espaçadas)
    const count = Math.round(TOTAL_DEPTH * 0.44)
    for (let i = 0; i < count; i++) {
      const t = i / count
      const z = -t * TOTAL_DEPTH - seeded(i * 3.1) * 4
      const side = i % 2 === 0 ? 1 : -1
      const x = side * (6 + seeded(i) * 13)
      const y = -3 + seeded(i * 2.2) * 11
      const w = 3 + seeded(i * 1.7) * 7
      const h = 0.35 + seeded(i * 2.9) * 0.9
      const d = 2 + seeded(i * 3.6) * 5
      const rotY = (seeded(i * 4.1) - 0.5) * 0.9
      const rotZ = (seeded(i * 5.3) - 0.5) * 0.18
      const isRed = seeded(i * 7.7) > 0.82
      arr.push({ key: i, pos: [x, y, z], size: [w, h, d], rot: [0, rotY, rotZ], isRed })
    }
    return arr
  }, [])

  // colunas verticais esparsas — dão sensação de escala monumental (algo que continua
  // além do campo de visão, para cima e para baixo)
  const columns = useMemo(() => {
    const arr = []
    const count = Math.round(TOTAL_DEPTH * 0.13)
    for (let i = 0; i < count; i++) {
      const t = i / count
      const z = -t * TOTAL_DEPTH - 6
      const side = i % 2 === 0 ? 1 : -1
      const x = side * (16 + seeded(i * 9.3) * 6)
      arr.push({ key: 'col' + i, pos: [x, -4, z], h: 22 + seeded(i * 6.6) * 10 })
    }
    return arr
  }, [])

  return (
    <group>
      {blocks.map((b) => (
        <mesh key={b.key} position={b.pos} rotation={b.rot} castShadow receiveShadow>
          <boxGeometry args={b.size} />
          <meshStandardMaterial
            color={b.isRed ? '#D4291C' : '#1B1917'}
            metalness={b.isRed ? 0.4 : 0.6}
            roughness={b.isRed ? 0.35 : 0.5}
            emissive={b.isRed ? '#3a0d08' : '#000000'}
            emissiveIntensity={b.isRed ? 0.5 : 0}
          />
        </mesh>
      ))}
      {columns.map((c) => (
        <mesh key={c.key} position={c.pos}>
          <cylinderGeometry args={[0.22, 0.3, c.h, 8]} />
          <meshStandardMaterial color="#121110" metalness={0.5} roughness={0.6} />
        </mesh>
      ))}
      {/* piso sutil — plano distante que ancora a profundidade sem virar "chão de grade genérico" */}
      <mesh position={[0, -9, -TOTAL_DEPTH / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[80, TOTAL_DEPTH + 60]} />
        <meshStandardMaterial color="#070707" metalness={0.2} roughness={0.9} />
      </mesh>
    </group>
  )
}
