import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Billboard } from '@react-three/drei'
import * as THREE from 'three'
import { SECTIONS } from '../data/sections'

// Guardian: a entidade do santuário. Não é um modelo detalhado — é a mesma linguagem
// visual do botão "ver todos os trabalhos" (pares de olhos vermelhos brilhando no
// escuro), em escala maior, espreitando o visitante em pontos-chave da jornada.
// Nunca um corpo visível: só os olhos, piscando, como se algo observasse de dentro
// da escuridão entre os obeliscos — clima de culto/presença, não monstro de jogo.

const Z = Object.fromEntries(SECTIONS.map((s) => [s.id, s.z]))

const SIGHTINGS = [
  { z: Z.prova - 10, x: -9, y: 2.4, scale: 1 },
  { z: Z.entregues - 24, x: 10, y: 0.5, scale: 1.3 },
  { z: Z.produtos - 14, x: -11, y: 3.2, scale: 0.85 },
  { z: Z.produtos - 32, x: 9, y: -1.2, scale: 1.5 },
  { z: Z.experimentos - 10, x: 0, y: 1.8, scale: 1.1 },
  { z: Z.sobre - 6, x: -7, y: 0.8, scale: 1 },
]

function EyePair({ x, y, z, scale, seed }) {
  const leftRef = useRef()
  const rightRef = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + seed * 10
    // piscar assíncrono — cada aparição tem seu próprio ritmo, nunca uniforme
    const cycle = (t % 4.2) / 4.2
    const blink = cycle > 0.9 && cycle < 0.97 ? 0.08 : 1
    const flicker = 0.85 + Math.sin(t * 2.3) * 0.15
    const intensity = blink * flicker
    if (leftRef.current) leftRef.current.material.emissiveIntensity = intensity * 2.2
    if (rightRef.current) rightRef.current.material.emissiveIntensity = intensity * 2.2
  })

  const gap = 0.26 * scale
  const r = 0.05 * scale

  return (
    <Billboard position={[x, y, z]}>
      <mesh ref={leftRef} position={[-gap, 0, 0]}>
        <circleGeometry args={[r, 16]} />
        <meshStandardMaterial color="#FF5A45" emissive="#FF5A45" emissiveIntensity={2} toneMapped={false} />
      </mesh>
      <mesh ref={rightRef} position={[gap, 0, 0]}>
        <circleGeometry args={[r, 16]} />
        <meshStandardMaterial color="#FF5A45" emissive="#FF5A45" emissiveIntensity={2} toneMapped={false} />
      </mesh>
      {/* glow suave por trás — sem isso os olhos leem como pontos genéricos, não presença */}
      <pointLight position={[0, 0, 0.3]} color="#D4291C" intensity={1.4} distance={5} decay={2} />
    </Billboard>
  )
}

export default function Guardian() {
  const sightings = useMemo(
    () => SIGHTINGS.map((s, i) => ({ ...s, seed: i * 1.37 + Math.sin(i) * 0.5 })),
    []
  )
  return (
    <group>
      {sightings.map((s, i) => (
        <EyePair key={i} {...s} />
      ))}
    </group>
  )
}
