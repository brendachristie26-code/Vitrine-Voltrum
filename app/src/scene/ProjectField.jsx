import { useMemo } from 'react'
import projects from '../data/projects.json'
import ProjectInstallation from './ProjectInstallation'
import { SECTIONS } from '../data/sections'

const ZONE_BY_CATEGORY = {
  entregue: SECTIONS.find((s) => s.id === 'entregues').z,
  produto: SECTIONS.find((s) => s.id === 'produtos').z,
  experimento: SECTIONS.find((s) => s.id === 'experimentos').z,
}

const ZONE_SPAN = {
  entregue: 42, // 8 projetos
  produto: 70,  // 23 projetos — zona mais longa
  experimento: 10, // 1 projeto
}

export default function ProjectField() {
  const placed = useMemo(() => {
    const byCategory = { entregue: [], produto: [], experimento: [] }
    projects.forEach((p) => { if (byCategory[p.category]) byCategory[p.category].push(p) })

    const result = []
    Object.entries(byCategory).forEach(([cat, list]) => {
      const zoneStart = ZONE_BY_CATEGORY[cat]
      const span = ZONE_SPAN[cat]
      list.forEach((p, idx) => {
        const t = list.length > 1 ? idx / (list.length - 1) : 0
        const z = zoneStart - t * span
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
