import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { TOTAL_DEPTH } from '../data/sections'

// Creatures: bichinhos voando e passando pelo chão — pedido da Christie pra dar mais
// vida ao santuário ("uns bixin voando, passando pelo chão"). Mesma lógica do
// "Guardian" (criatura sugerida, não modelo detalhado): pequenas presenças de brasa
// que cruzam o caminho, nunca um bicho "bonitinho" — mantém o clima de culto/sombra.
//
// Tudo em InstancedMesh: dezenas de bichos custam o mesmo que 1 draw call cada tipo,
// nada de useFrame por instância individual (lição de hoje: muita coisa simultânea
// por frame é o que trava a cena, não a quantidade de objetos em si).

function seeded(i) {
  const x = Math.sin(i * 53.91) * 7321.3
  return x - Math.floor(x)
}

const FLYER_COUNT = 26
const CRAWLER_COUNT = 14

const FLYER_WING_SHAPE = (() => {
  const s = new THREE.Shape()
  s.moveTo(0, 0)
  s.lineTo(0.22, 0.08)
  s.lineTo(0.16, 0)
  s.lineTo(0.22, -0.08)
  s.closePath()
  return s
})()
const FLYER_GEOMETRY = new THREE.ShapeGeometry(FLYER_WING_SHAPE)

const CRAWLER_GEOMETRY = new THREE.ConeGeometry(0.08, 0.16, 5)

function Flyers() {
  const meshRef = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const flyers = useMemo(
    () =>
      Array.from({ length: FLYER_COUNT }, (_, i) => ({
        baseX: (seeded(i * 1.7) - 0.5) * 24,
        baseY: -5 + seeded(i * 2.3) * 9,
        baseZ: -seeded(i * 3.1) * TOTAL_DEPTH,
        radius: 1.2 + seeded(i * 4.7) * 2.4,
        speed: 0.25 + seeded(i * 5.3) * 0.35,
        phase: seeded(i * 6.1) * Math.PI * 2,
        bob: 0.4 + seeded(i * 7.3) * 0.6,
      })),
    []
  )

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.getElapsedTime()
    flyers.forEach((f, i) => {
      const angle = t * f.speed + f.phase
      const x = f.baseX + Math.cos(angle) * f.radius
      const z = f.baseZ + Math.sin(angle) * f.radius
      const y = f.baseY + Math.sin(t * 1.6 + f.phase) * f.bob
      dummy.position.set(x, y, z)
      dummy.rotation.y = -angle + Math.PI / 2
      // batida de asa rápida: achata/estica no eixo Y da própria geometria da asa
      const flap = 0.5 + Math.abs(Math.sin(t * 14 + f.phase)) * 0.6
      dummy.scale.set(1, flap, 1)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[FLYER_GEOMETRY, undefined, FLYER_COUNT]}>
      <meshBasicMaterial color="#FF6A4D" side={THREE.DoubleSide} transparent opacity={0.85} toneMapped={false} />
    </instancedMesh>
  )
}

function Crawlers() {
  const meshRef = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const crawlers = useMemo(
    () =>
      Array.from({ length: CRAWLER_COUNT }, (_, i) => ({
        z: -seeded(i * 2.9) * TOTAL_DEPTH,
        lane: (seeded(i * 3.7) - 0.5) * 9,
        speed: 0.5 + seeded(i * 4.1) * 0.8,
        span: 2.2 + seeded(i * 5.9) * 2.6,
        phase: seeded(i * 6.7) * Math.PI * 2,
      })),
    []
  )

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.getElapsedTime()
    crawlers.forEach((c, i) => {
      const x = c.lane + Math.sin(t * c.speed * 0.3 + c.phase) * c.span
      dummy.position.set(x, -8.75, c.z)
      dummy.rotation.y = Math.cos(t * c.speed * 0.3 + c.phase) * 0.6
      // escurece/sobe levemente pra sugerir passinhos, sem custo de bone/skeleton
      const scurry = 0.9 + Math.abs(Math.sin(t * 10 + c.phase)) * 0.2
      dummy.scale.set(scurry, scurry, scurry)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[CRAWLER_GEOMETRY, undefined, CRAWLER_COUNT]}>
      <meshStandardMaterial color="#120d0a" emissive="#B3241A" emissiveIntensity={0.6} roughness={0.7} />
    </instancedMesh>
  )
}

export default function Creatures() {
  return (
    <group>
      <Flyers />
      <Crawlers />
    </group>
  )
}
