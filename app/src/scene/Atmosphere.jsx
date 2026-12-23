import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { TOTAL_DEPTH } from '../data/sections'

// Atmosphere: névoa rente ao chão + poeira flutuante em suspensão. Isto é o que
// transforma geometria parada em "lugar com ar dentro" — sem isso qualquer cena 3D
// lê como maquete, por mais detalhada que a arquitetura seja.

function seeded(i) {
  const x = Math.sin(i * 78.233) * 12543.123
  return x - Math.floor(x)
}

function GroundMist() {
  const planes = useMemo(() => {
    const arr = []
    const count = Math.round(TOTAL_DEPTH * 0.3)
    for (let i = 0; i < count; i++) {
      const t = i / count
      const z = -t * TOTAL_DEPTH
      const x = (seeded(i) - 0.5) * 34
      const y = -8.8 + seeded(i * 3.3) * 0.6
      const scale = 5 + seeded(i * 2.1) * 9
      const rotY = seeded(i * 5.5) * Math.PI
      arr.push({ key: i, pos: [x, y, z], scale, rotY, speed: 0.04 + seeded(i * 4.4) * 0.06 })
    }
    return arr
  }, [])

  const group = useRef()
  useFrame(({ clock }) => {
    if (!group.current) return
    const t = clock.getElapsedTime()
    group.current.children.forEach((m, i) => {
      m.position.x = planes[i].pos[0] + Math.sin(t * planes[i].speed + i) * 1.4
      m.material.opacity = 0.09 + Math.sin(t * 0.15 + i) * 0.03
    })
  })

  return (
    <group ref={group}>
      {planes.map((p) => (
        <mesh key={p.key} position={p.pos} rotation={[-Math.PI / 2, 0, p.rotY]}>
          <circleGeometry args={[p.scale, 16]} />
          <meshBasicMaterial color="#B3241A" transparent opacity={0.1} depthWrite={false} />
        </mesh>
      ))}
    </group>
  )
}

function DustMotes() {
  const ref = useRef()
  const count = 900

  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (seeded(i * 1.1) - 0.5) * 36
      positions[i * 3 + 1] = -9 + seeded(i * 2.2) * 16
      positions[i * 3 + 2] = -seeded(i * 3.3) * TOTAL_DEPTH
      speeds[i] = 0.15 + seeded(i * 4.4) * 0.35
    }
    return { positions, speeds }
  }, [])

  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.getElapsedTime()
    const posAttr = ref.current.geometry.attributes.position
    for (let i = 0; i < count; i++) {
      posAttr.array[i * 3 + 1] += Math.sin(t * speeds[i] + i) * 0.0009
      posAttr.array[i * 3] += Math.cos(t * speeds[i] * 0.6 + i) * 0.0006
    }
    posAttr.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#FF8A6B"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

export default function Atmosphere() {
  return (
    <group>
      <GroundMist />
      <DustMotes />
    </group>
  )
}
