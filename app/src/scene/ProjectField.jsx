import { useMemo } from 'react'
import projects from '../data/projects.json'
import ProjectInstallation from './ProjectInstallation'
import { SECTIONS } from '../data/sections'

const ZONE_BY_CATEGORY = {
  entregue: SECTIONS.find((s) => s.id === 'entregues').z,
  produto: SECTIONS.find((s) => s.id === 'produtos').z,
  experimento: SECTIONS.find((s) => s.id === 'experimentos').z,
}

// Espaçamento fixo entre instalações consecutivas, em unidades Z — cada projeto ocupa
// sua PRÓPRIA profundidade exclusiva (nunca compartilha Z com outro, mesmo alternando
// lado), senão duas instalações de lados opostos ficam visíveis e legíveis ao mesmo
// tempo e o texto 3D de ambas se mistura (era exatamente o bug visto no teste real).
const STEP = 9

export default function ProjectField() {
  const placed = useMemo(() => {
    const byCategory = { entregue: [], produto: [], experimento: [] }
    projects.forEach((p) => { if (byCategory[p.category]) byCategory[p.category].push(p) })

    const result = []
    Object.entries(byCategory).forEach(([cat, list]) => {
      const zoneStart = ZONE_BY_CATEGORY[cat]
      list.forEach((p, idx) => {
        const z = zoneStart - idx * STEP
        const side = idx % 2 === 0 ? 1 : -1
        const x = side * 4.5
        const y = -1 + Math.sin(idx * 1.3) * 0.6
        const rotY = side > 0 ? -0.35 : 0.35
        result.push({ project: p, position: [x, y, z], rotationY: rotY })
      })
    })
    return result
  }, [])

  return (
    <group>
      {placed.map((p) => (
        <ProjectInstallation
          key={p.project.category + p.project.num}
          project={p.project}
          position={p.position}
          rotationY={p.rotationY}
        />
      ))}
    </group>
  )
}
