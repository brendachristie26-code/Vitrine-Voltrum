import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import * as THREE from 'three'
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing'
import Sanctuary from './Sanctuary'
import StatsField from './StatsField'
import Guardian from './Guardian'
import Atmosphere from './Atmosphere'
import ScrollRig from './ScrollRig'
import ExploreController from './ExploreController'
import { TOTAL_DEPTH } from '../data/sections'

export default function Scene({ progressRef, exploring, joystickRef }) {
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
        <ambientLight intensity={0.2} />
        {/* luz principal vermelha vinda de baixo-frente — assinatura visual, não neon disperso.
            Espaçada ao longo de toda a profundidade — ritmo repetido e controlado,
            nunca um "corredor" uniformemente aceso. */}
        {Array.from({ length: Math.ceil(TOTAL_DEPTH / 16) + 1 }, (_, i) => (
          <pointLight key={i} position={[0, -5, 2 - i * 16]} color="#D4291C" intensity={7} distance={32} decay={2} />
        ))}
        {/* luzes roxas intercaladas — reforçam a camada "corrompida" */}
        {Array.from({ length: Math.ceil(TOTAL_DEPTH / 24) + 1 }, (_, i) => (
          <pointLight key={'p' + i} position={[0, 3, -8 - i * 24]} color="#6B2A6E" intensity={3.5} distance={26} decay={2} />
        ))}
        {/* luz de contorno fria vindo de cima — separa as formas do fundo (rim light cinematográfico) */}
        <directionalLight position={[6, 14, -4]} intensity={0.85} color="#EDEAE3" />

        <Sanctuary />
        <Atmosphere />
        <StatsField />
        <Guardian />
        {exploring ? (
          <ExploreController joystickRef={joystickRef} />
        ) : (
          <ScrollRig progressRef={progressRef} />
        )}

        <EffectComposer multisampling={0}>
          <Bloom luminanceThreshold={0.18} luminanceSmoothing={0.9} intensity={0.9} height={300} mipmapBlur />
          <Noise opacity={0.025} />
          <Vignette eskil={false} offset={0.15} darkness={1.05} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  )
}
