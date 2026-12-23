import { useMemo } from 'react'
import { TOTAL_DEPTH } from '../data/sections'

// Santuário: arquitetura de fundo reformulada com clima de culto/ruína — não mais
// blocos retangulares genéricos de "tech". Obeliscos talhados (topo em cunha),
// inclinação leve de ruína, e anéis rituais ocasionais flutuando como selos.
// Paleta: preto profundo + vermelho-culto (assinatura) + roxo-corrompido (sombra/profundidade)
// + um raro toque dourado (sagrado/raro, não decorativo em excesso).

function seeded(i) {
  // PRNG determinístico simples (sem dependência externa) — mesma disposição sempre
  const x = Math.sin(i * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

export default function Monument() {
  const obelisks = useMemo(() => {
    const arr = []
    const count = Math.round(TOTAL_DEPTH * 0.44)
    for (let i = 0; i < count; i++) {
      const t = i / count
      const z = -t * TOTAL_DEPTH - seeded(i * 3.1) * 4
      const side = i % 2 === 0 ? 1 : -1
      const x = side * (6 + seeded(i) * 13)
      const y = -3 + seeded(i * 2.2) * 11
      const w = 2.2 + seeded(i * 1.7) * 4.5
      const h = 2.6 + seeded(i * 2.9) * 6.5
      const d = w
      // inclinação de ruína: não perfeitamente vertical, como se tivesse afundado com o tempo
      const rotY = (seeded(i * 4.1) - 0.5) * 0.9
      const rotZ = (seeded(i * 5.3) - 0.5) * 0.22
      const kind = seeded(i * 7.7)
      const isRed = kind > 0.84
      const isPurple = kind > 0.62 && kind <= 0.84
      arr.push({ key: i, pos: [x, y, z], size: [w, h, d], rot: [0, rotY, rotZ], isRed, isPurple })
    }
    return arr
  }, [])

  // colunas verticais esparsas — escala monumental que continua além do campo de visão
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

  // selos rituais: anéis finos emissivos, flutuando raramente — marca de culto, não decoração
  const seals = useMemo(() => {
    const arr = []
    const count = Math.round(TOTAL_DEPTH * 0.06)
    for (let i = 0; i < count; i++) {
      const t = i / count
      const z = -t * TOTAL_DEPTH - 10 - seeded(i * 8.2) * 6
      const side = i % 2 === 0 ? 1 : -1
      const x = side * (3 + seeded(i * 5.5) * 4)
      const y = -1 + seeded(i * 3.3) * 6
      const r = 0.9 + seeded(i * 6.1) * 0.6
      const isGold = seeded(i * 9.9) > 0.78
      arr.push({ key: 'seal' + i, pos: [x, y, z], r, isGold })
    }
    return arr
  }, [])

  return (
    <group>
      {obelisks.map((b) => (
        <mesh key={b.key} position={b.pos} rotation={b.rot} castShadow receiveShadow>
          {/* cone com topo achatado = obelisco talhado, não caixa genérica */}
          <coneGeometry args={[Math.max(b.size[0], b.size[2]) * 0.5, b.size[1], 4]} />
          <meshStandardMaterial
            color={b.isRed ? '#D4291C' : b.isPurple ? '#2A1030' : '#1B1917'}
            metalness={b.isRed ? 0.4 : 0.55}
            roughness={b.isRed ? 0.35 : 0.55}
            emissive={b.isRed ? '#3a0d08' : b.isPurple ? '#2A1030' : '#000000'}
            emissiveIntensity={b.isRed ? 0.5 : b.isPurple ? 0.35 : 0}
          />
        </mesh>
      ))}
      {columns.map((c) => (
        <mesh key={c.key} position={c.pos}>
          <cylinderGeometry args={[0.2, 0.32, c.h, 8]} />
          <meshStandardMaterial color="#121110" metalness={0.5} roughness={0.6} />
        </mesh>
      ))}
      {seals.map((s) => (
        <mesh key={s.key} position={s.pos} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[s.r, 0.025, 8, 32]} />
          <meshStandardMaterial
            color={s.isGold ? '#C9A227' : '#D4291C'}
            emissive={s.isGold ? '#8a6c16' : '#D4291C'}
            emissiveIntensity={s.isGold ? 0.6 : 0.9}
            metalness={0.3}
            roughness={0.4}
          />
        </mesh>
      ))}
      {/* piso sutil — ancora a profundidade sem virar "chão de grade genérico" */}
      <mesh position={[0, -9, -TOTAL_DEPTH / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[80, TOTAL_DEPTH + 60]} />
        <meshStandardMaterial color="#070707" metalness={0.2} roughness={0.9} />
      </mesh>
    </group>
  )
}
