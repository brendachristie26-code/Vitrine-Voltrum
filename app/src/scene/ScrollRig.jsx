import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import { TOTAL_DEPTH } from '../data/sections'

// ScrollRig: move a câmera ao longo do eixo Z conforme o progresso de scroll (0..1),
// com um leve drift lateral e de altura ligado ao mouse — não é um "passeio de túnel":
// a trajetória não é uma reta no centro, serpenteia suavemente entre os blocos da estrutura.
export default function ScrollRig({ progressRef }) {
  const { camera } = useThree()
  const mouse = useRef({ x: 0, y: 0 })
  const current = useRef({ z: 0, x: 0, y: 1.4, lookX: 0, lookY: 1.2 })

  if (typeof window !== 'undefined' && !ScrollRig._bound) {
    ScrollRig._bound = true
    window.addEventListener('mousemove', (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) - 0.5
      mouse.current.y = (e.clientY / window.innerHeight) - 0.5
    }, { passive: true })
  }

  useFrame(() => {
    const p = progressRef.current // 0..1
    const targetZ = p * -TOTAL_DEPTH
    // serpenteia em X com duas senoides de frequência diferente — orgânico, não mecânico
    const targetX = Math.sin(p * Math.PI * 3.1) * 3.2 + mouse.current.x * 1.6
    const targetY = 1.4 + Math.sin(p * Math.PI * 2.1) * 1.1 - mouse.current.y * 0.8

    current.current.z += (targetZ - current.current.z) * 0.065
    current.current.x += (targetX - current.current.x) * 0.05
    current.current.y += (targetY - current.current.y) * 0.05

    camera.position.set(current.current.x, current.current.y, current.current.z)

    const lookTargetX = current.current.x + Math.sin(p * Math.PI * 3.1 + 0.4) * 2.0
    const lookTargetY = current.current.y - 0.3
    current.current.lookX += (lookTargetX - current.current.lookX) * 0.08
    current.current.lookY += (lookTargetY - current.current.lookY) * 0.08

    camera.lookAt(current.current.lookX, current.current.lookY, current.current.z - 14)
  })

  return null
}
