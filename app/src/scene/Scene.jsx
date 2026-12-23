import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import * as THREE from 'three'
import Monument from './Monument'
import StatsField from './StatsField'
import Guardian from './Guardian'
import ScrollRig from './ScrollRig'
import { TOTAL_DEPTH } from '../data/sections'

export default function Scene({ progressRef }) {
  return (
    <Canvas
      shadows
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      camera={{ fov: 48, near: 0.1, far: 220, position: [0, 1.4, 4] }}
      onCreated={({ scene }) => {
        scene.fog = new THREE.Fog('#0A0A0A', 16, 85)
        scene.background = new THREE.Color('#0A0A0A')
      }}
    >
      <Suspense fallback={null}>
        {/* luz-base fria e discreta — a cena deve ler como preto profundo, não cinza médio */}
        <ambientLight intensity={0.22} />
        {/* luz principal vermelha vinda de baixo-frente — assinatura visual, não neon disperso.
            Espaçada a cada ~18 unidades ao longo de toda a profundidade (440) — ritmo
            repetido e controlado, nunca um "corredor" uniformemente aceso. */}
        {Array.from({ length: Math.ceil(TOTAL_DEPTH / 16) + 1 }, (_, i) => (
          <pointLight key={i} position={[0, -5, 2 - i * 16]} color="#D4291C" intensity={7} distance={32} decay={2} />
        ))}
        {/* luzes roxas intercaladas — reforçam a camada "corrompida" dos obeliscos próximos */}
        {Array.from({ length: Math.ceil(TOTAL_DEPTH / 24) + 1 }, (_, i) => (
          <pointLight key={'p' + i} position={[0, 3, -8 - i * 24]} color="#6B2A6E" intensity={3.5} distance={26} decay={2} />
        ))}
        {/* luz de contorno fria vindo de cima — separa as formas do fundo (rim light cinematográfico) */}
        <directionalLight position={[6, 14, -4]} intensity={0.9} color="#EDEAE3" />

        <Monument />
        <StatsField />
        <Guardian />
        <ScrollRig progressRef={progressRef} />
      </Suspense>
    </Canvas>
  )
}
