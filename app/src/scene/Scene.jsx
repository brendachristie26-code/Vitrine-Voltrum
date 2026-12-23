import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import * as THREE from 'three'
import Monument from './Monument'
import ProjectField from './ProjectField'
import ScrollRig from './ScrollRig'
import { TOTAL_DEPTH } from '../data/sections'

export default function Scene({ progressRef }) {
  return (
    <Canvas
      shadows
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      camera={{ fov: 48, near: 0.1, far: 220, position: [0, 1.4, 4] }}
      onCreated={({ scene }) => {
        // fog curto de propósito: com instalações de projeto espaçadas a cada 9 unidades,
        // um alcance de névoa maior deixa 2-3 legíveis ao mesmo tempo e o texto se mistura
        scene.fog = new THREE.Fog('#0A0A0A', 6, 22)
        scene.background = new THREE.Color('#0A0A0A')
      }}
    >
      <Suspense fallback={null}>
        {/* luz-base fria e discreta — a cena deve ler como preto profundo, não cinza médio */}
        <ambientLight intensity={0.22} />
        {/* luz principal vermelha vinda de baixo-frente — assinatura visual, não neon disperso.
            Espaçada a cada ~18 unidades ao longo de toda a profundidade (440) — ritmo
            repetido e controlado, nunca um "corredor" uniformemente aceso. */}
        {Array.from({ length: Math.ceil(TOTAL_DEPTH / 18) + 1 }, (_, i) => (
          <pointLight key={i} position={[0, -6, 2 - i * 18]} color="#D4291C" intensity={6} distance={24} decay={2} />
        ))}
        {/* luz de contorno fria vindo de cima — separa as formas do fundo (rim light cinematográfico) */}
        <directionalLight position={[6, 14, -4]} intensity={0.9} color="#EDEAE3" />

        <Monument />
        <ProjectField />
        <ScrollRig progressRef={progressRef} />
      </Suspense>
    </Canvas>
  )
}
