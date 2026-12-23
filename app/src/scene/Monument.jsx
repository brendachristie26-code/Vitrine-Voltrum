import { useMemo } from 'react'
import { TOTAL_DEPTH } from '../data/sections'

// Santuário: arquitetura de fundo com clima de culto/ruína — cidade-templo densa,
// não um punhado de formas esparsas no breu. Obeliscos talhados (cone com topo
// achatado), inclinação leve de ruína, selos rituais flutuando, e uma segunda camada
// mais baixa e mais densa perto do chão pra dar sensação de aglomerado/skyline,
// não só "peças grandes espalhadas".
// Paleta: preto profundo + vermelho-culto (assinatura) + roxo-corrompido (sombra/profundidade)
// + um raro toque dourado (sagrado/raro, não decorativo em excesso).

function seeded(i) {
  // PRNG determinístico simples (sem dependência externa) — mesma disposição sempre
  const x = Math.sin(i * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

export default function Monument() {
  // camada principal: obeliscos grandes, a mesma espinha dorsal de antes, mas
  // bem mais densa (quase o dobro) e com x mais variado — não só duas filas simétricas
  const obelisks = useMemo(() => {
    const arr = []
    const count = Math.round(TOTAL_DEPTH * 0.95)
    for (let i = 0; i < count; i++) {
      const t = i / count
      const z = -t * TOTAL_DEPTH - seeded(i * 3.1) * 3
      const side = i % 2 === 0 ? 1 : -1
      const x = side * (4 + seeded(i) * 17)
      const y = -4 + seeded(i * 2.2) * 13
      const w = 1.8 + seeded(i * 1.7) * 4.2
      const h = 2.2 + seeded(i * 2.9) * 8.5
      const d = w
      // inclinação de ruína: não perfeitamente vertical, como se tivesse afundado com o tempo
      const rotY = (seeded(i * 4.1) - 0.5) * 0.9
      const rotZ = (seeded(i * 5.3) - 0.5) * 0.22
      const kind = seeded(i * 7.7)
      const isRed = kind > 0.84
      const isPurple = kind > 0.6 && kind <= 0.84
      arr.push({ key: i, pos: [x, y, z], size: [w, h, d], rot: [0, rotY, rotZ], isRed, isPurple })
    }
    return arr
  }, [])

  // camada próxima: obeliscos menores e mais perto do eixo de passagem — preenche o
  // "vazio do meio" que sobrava entre as duas filas da camada principal
  const nearObelisks = useMemo(() => {
    const arr = []
    const count = Math.round(TOTAL_DEPTH * 0.6)
    for (let i = 0; i < count; i++) {
      const t = i / count
      const z = -t * TOTAL_DEPTH - 2 - seeded(i * 4.4) * 3
      const side = i % 2 === 0 ? 1 : -1
      const x = side * (2.5 + seeded(i * 1.9) * 5)
      const y = -5 + seeded(i * 3.1) * 7
      const w = 0.9 + seeded(i * 2.2) * 1.8
      const h = 1.2 + seeded(i * 3.6) * 3.5
      const rotY = (seeded(i * 5.5) - 0.5) * 1.1
      const rotZ = (seeded(i * 6.6) - 0.5) * 0.3
      const kind = seeded(i * 8.8)
      const isRed = kind > 0.88
      const isPurple = kind > 0.68 && kind <= 0.88
      arr.push({ key: 'near' + i, pos: [x, y, z], size: [w, h, w], rot: [0, rotY, rotZ], isRed, isPurple })
    }
    return arr
  }, [])

  // colunas verticais esparsas — escala monumental que continua além do campo de visão
  const columns = useMemo(() => {
    const arr = []
    const count = Math.round(TOTAL_DEPTH * 0.22)
    for (let i = 0; i < count; i++) {
      const t = i / count
      const z = -t * TOTAL_DEPTH - 6
      const side = i % 2 === 0 ? 1 : -1
      const x = side * (16 + seeded(i * 9.3) * 8)
      arr.push({ key: 'col' + i, pos: [x, -4, z], h: 22 + seeded(i * 6.6) * 12 })
    }
    return arr
  }, [])

  // selos rituais: anéis finos emissivos, flutuando com mais frequência — marca de
  // culto recorrente, não um detalhe raro demais pra notar
  const seals = useMemo(() => {
    const arr = []
    const count = Math.round(TOTAL_DEPTH * 0.14)
    for (let i = 0; i < count; i++) {
      const t = i / count
      const z = -t * TOTAL_DEPTH - 10 - seeded(i * 8.2) * 6
      const side = i % 2 === 0 ? 1 : -1
      const x = side * (3 + seeded(i * 5.5) * 5)
      const y = -2 + seeded(i * 3.3) * 8
      const r = 0.7 + seeded(i * 6.1) * 0.7
      const isGold = seeded(i * 9.9) > 0.8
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
      {nearObelisks.map((b) => (
        <mesh key={b.key} position={b.pos} rotation={b.rot} castShadow receiveShadow>
          <coneGeometry args={[Math.max(b.size[0], b.size[2]) * 0.5, b.size[1], 4]} />
          <meshStandardMaterial
            color={b.isRed ? '#D4291C' : b.isPurple ? '#2A1030' : '#141210'}
            metalness={b.isRed ? 0.4 : 0.5}
            roughness={0.55}
            emissive={b.isRed ? '#3a0d08' : b.isPurple ? '#2A1030' : '#000000'}
            emissiveIntensity={b.isRed ? 0.45 : b.isPurple ? 0.3 : 0}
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
