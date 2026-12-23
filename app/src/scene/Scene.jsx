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
        scene.fog = new THREE.Fog('#0A0A0A', 18, 70)
        scene.background = new THREE.Color('#0A0A0A')
      }}
    >
      <Suspense fallback={null}>
        {/* luz-base fria e discreta — a cena deve ler como preto profundo, não cinza médio */}
        <ambientLight intensity={0.22} />
        {/* luz principal vermelha vinda de baixo-frente — assinatura visual, não neon disperso */}
        <pointLight position={[0, -6, 2]} color="#D4291C" intensity={6} distance={40} decay={2} />
        <pointLight position={[0, -6, -40]} color="#D4291C" intensity={6} distance={40} decay={2} />
        <pointLight position={[0, -6, -90]} color="#D4291C" intensity={6} distance={40} decay={2} />
        <pointLight position={[0, -6, -140]} color="#D4291C" intensity={6} distance={40} decay={2} />
        <pointLight position={[0, -6, -190]} color="#D4291C" intensity={6} distance={40} decay={2} />
        {/* luz de contorno fria vindo de cima — separa as formas do fundo (rim light cinematográfico) */}
        <directionalLight position={[6, 14, -4]} intensity={0.9} color="#EDEAE3" />

        <Monument />
        <ProjectField />
        <ScrollRig progressRef={progressRef} />
      </Suspense>
    </Canvas>
  )
}
