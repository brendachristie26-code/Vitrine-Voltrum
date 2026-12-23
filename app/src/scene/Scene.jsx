import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import * as THREE from 'three'
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing'
import Sanctuary from './Sanctuary'
import StatsField from './StatsField'
import Guardian from './Guardian'
import Atmosphere from './Atmosphere'
import ExploreController from './ExploreController'
import Portal from './Portal'
import RuneStones from './RuneStone'
import { TOTAL_DEPTH } from '../data/sections'

// Scene: a experiência é só o modo Explorar agora — o personagem anda livremente
// pelo santuário desde o carregamento da página (sem scroll-trilho nem botão pra
// "ativar" exploração). A copy institucional vive em RuneStones — placas de pedra
// gravadas espalhadas pelo percurso (Christie rejeitou o texto HTML flutuante sobre
// a cena: pediu algo "mágico", escritura na pedra). Ao chegar na antecâmara final,
// App.jsx navega pra trabalhos.html.
export default function Scene({ joystickRef, posRef, onEnterPortal }) {
  return (
    <Canvas
      shadows
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      camera={{ fov: 48, near: 0.1, far: 220, position: [0, -5.2, 11.2] }}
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
            Intensidade/alcance calibrados pra uma câmera que passa perto do chão o
            tempo todo (não mais só de longe, como no scroll antigo) — valores altos
            demais saturavam tudo numa mancha vermelha lisa sem relevo. */}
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
        <Portal />
        {/* Suspense próprio: RuneStones carrega ~50 instâncias de <Text> (2-3 por
            runa x 20 runas), todas pedindo a mesma fonte local via rede. Se uma só
            dessas requisições for lenta ou falhar numa rede ruim, o Suspense PAI
            nunca resolve e a cena inteira some (tela preta) — mesmo bug já visto
            com o avatar (ver comentário abaixo) e com StatsField (ver seu arquivo),
            mas aqui agravado pelo volume de textos simultâneos. Isolando aqui,
            o pior caso é só as runas "piscarem" ausentes por um instante. */}
        <Suspense fallback={null}>
          <RuneStones />
        </Suspense>
        {/* Suspense próprio: o avatar (.glb de ~3.6MB) não pode derrubar a cena
            inteira pro fallback enquanto carrega — isso deixava a tela toda preta
            (sem ruínas, sem luzes aparentes) até o modelo terminar de baixar. Com
            um Suspense isolado aqui, só o avatar "pisca" ausente por um instante;
            Sanctuary/Atmosphere/Guardian/luzes acima seguem renderizando normal. */}
        <Suspense fallback={null}>
          <ExploreController joystickRef={joystickRef} posRef={posRef} onEnterPortal={onEnterPortal} />
        </Suspense>

        <EffectComposer multisampling={0}>
          <Bloom luminanceThreshold={0.32} luminanceSmoothing={0.85} intensity={0.55} height={300} mipmapBlur />
          <Noise opacity={0.025} />
          <Vignette eskil={false} offset={0.15} darkness={1.05} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  )
}
