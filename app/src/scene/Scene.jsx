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
        <ambientLight intensity={0.26} />
        {/* luz principal vermelha vinda de baixo-frente — assinatura visual, não neon disperso.
            Espaçada ao longo de toda a profundidade — ritmo repetido e controlado,
            nunca um "corredor" uniformemente aceso.
            Intensidade/alcance reduzidos (eram 7/32): vistos de longe pelo ScrollRig
            ficavam dramáticos, mas no modo Explorar a câmera passa perto do chão/das
            luzes e tudo saturava numa mancha vermelha lisa sem relevo — bug visto ao
            vivo pela Christie (vídeo: cena inteira vermelha, sem leitura de forma). */}
        {Array.from({ length: Math.ceil(TOTAL_DEPTH / 16) + 1 }, (_, i) => (
          <pointLight key={i} position={[0, -5, 2 - i * 16]} color="#D4291C" intensity={3.2} distance={20} decay={2.4} />
        ))}
        {/* luzes roxas intercaladas — reforçam a camada "corrompida" */}
        {Array.from({ length: Math.ceil(TOTAL_DEPTH / 24) + 1 }, (_, i) => (
          <pointLight key={'p' + i} position={[0, 3, -8 - i * 24]} color="#6B2A6E" intensity={2} distance={18} decay={2.4} />
        ))}
        {/* luz de contorno fria vindo de cima — separa as formas do fundo (rim light cinematográfico) */}
        <directionalLight position={[6, 14, -4]} intensity={0.85} color="#EDEAE3" />

        <Sanctuary />
        <Atmosphere />
        <StatsField />
        <Guardian />
        {/* Suspense próprio: o avatar (.glb de ~3.6MB) não pode derrubar a cena
            inteira pro fallback enquanto carrega — isso deixava a tela toda preta
            (sem ruínas, sem luzes aparentes) até o modelo terminar de baixar. Com
            um Suspense isolado aqui, só o avatar "pisca" ausente por um instante;
            Sanctuary/Atmosphere/Guardian/luzes acima seguem renderizando normal. */}
        {exploring ? (
          <Suspense fallback={null}>
            <ExploreController joystickRef={joystickRef} />
          </Suspense>
        ) : (
          <ScrollRig progressRef={progressRef} />
        )}

        <EffectComposer multisampling={0}>
          <Bloom luminanceThreshold={0.32} luminanceSmoothing={0.85} intensity={0.55} height={300} mipmapBlur />
          <Noise opacity={0.025} />
          <Vignette eskil={false} offset={0.15} darkness={1.05} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  )
}
