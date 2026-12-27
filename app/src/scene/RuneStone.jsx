import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Text } from '@react-three/drei'
import { SECTIONS } from '../data/sections'
import { RUNES } from '../data/runes'
import { RUNE_TEXT } from '../i18n/translations'
import { useLanguage } from '../i18n/LanguageContext'

// Mobile não aguenta ~54 instâncias de <Text> (SDF, caro) + sombras simultâneas —
// ficava pesadíssimo e derrubava o frame rate a ponto do personagem "não andar"
// (o useFrame do controlador seguia rodando, só que a poucos FPS). Só a runa mais
// próxima do avatar (dentro de VISIBLE_RANGE) realmente desenha texto; as demais
// ficam só como pedra muda até o personagem chegar perto — nada é desmontado,
// então não há re-carregamento ao entrar/sair do alcance.
const VISIBLE_RANGE = 14

// RuneStone: substitui os painéis de texto HTML flutuando sobre a cena (Overlay.jsx
// antigo) por placas de pedra gravadas, espalhadas fisicamente pelo percurso —
// pedido direto da Christie ("tinha que ser mágico, tipo escritura na pedra... em
// várias pedras durante o percurso"). O texto some do HTML e passa a existir dentro
// do mundo 3D: cada runa é uma laje de pedra inclinada, com o texto gravado
// (emissivo fraco, cor âmbar/dourada — como brasa, não holofote branco) e um brilho
// pulsante sutil, como se a escrita "acordasse" perto de quem passa.

// BUG REAL por trás de "as runas não estão aparecendo": o <Text> montava
// certinho (confirmado via debug), a lógica de distância/culling também batia
// (confirmado via debug) — mas a fonte NUNCA era requisitada (zero entradas em
// performance.getEntriesByType('resource') pro arquivo .woff, mesmo com <Text>
// montado). Causa: vite.config usa base: './' (relativo), então
// import.meta.env.BASE_URL vira './' e a URL da fonte fica './fonts/...'.
// troika-three-text carrega/faz layout de fonte dentro de um Web Worker — e
// dentro do worker, uma URL relativa resolve contra a URL do próprio script do
// worker (um blob: URL), não contra a página. Isso quebra silenciosamente: sem
// erro de rede, sem exceção, só o texto nunca aparecendo. Fix: resolver sempre
// uma URL absoluta em runtime (new URL contra location.href), que funciona
// igual dentro e fora do worker.
const FONT_BOLD = new URL(`${import.meta.env.BASE_URL}fonts/archivo-800.woff`, window.location.href).href
const FONT_MEDIUM = new URL(`${import.meta.env.BASE_URL}fonts/archivo-500.woff`, window.location.href).href

function seeded(i) {
  const x = Math.sin(i * 17.233) * 12398.233
  return x - Math.floor(x)
}

// perfil de laje de pedra: retângulo irregular com cantos levemente quebrados —
// lê como fragmento de rocha entalhada, não uma placa de sinalização perfeita.
function slabShape() {
  const s = new THREE.Shape()
  s.moveTo(-1.55, -1)
  s.lineTo(1.5, -1.08)
  s.lineTo(1.62, 0.55)
  s.lineTo(1.3, 1.05)
  s.lineTo(-1.2, 1.1)
  s.lineTo(-1.6, 0.4)
  s.closePath()
  return s
}
const SLAB_GEOMETRY = new THREE.ExtrudeGeometry(slabShape(), {
  depth: 0.22,
  bevelEnabled: true,
  bevelThickness: 0.03,
  bevelSize: 0.03,
  bevelSegments: 1,
  curveSegments: 1,
})
SLAB_GEOMETRY.center()
SLAB_GEOMETRY.computeVertexNormals()

const Z = Object.fromEntries(SECTIONS.map((s) => [s.id, s.z]))

// BUG REAL por trás da 2a parte de "as runas não estão aparecendo": o texto
// em si renderizava perfeitamente (confirmado via onSync: instanceCount=10
// batendo com os 10 glifos de "UMA PESSOA,", worldPos correto, visible=true)
// — só que a cor do texto (#D4291C, um vermelho escuro) e a animação de glow
// entre #7A1710/#FF5A45 (também vermelhos) se perdiam contra o fundo vermelho
// saturado das pointLight da cena, pelo mesmo motivo que a pedra escura
// também sumia. Troca pra âmbar/dourado (mesmo tom que resolveu a pedra),
// que contrasta de verdade com o vermelho dominante.
const GLOW_LOW = new THREE.Color('#8a5a1a')
const GLOW_HIGH = new THREE.Color('#FFC266')
const GLOW_TMP = new THREE.Color()

function Rune({ index, zoneZ, offset, side, posRef }) {
  const glowRef = useRef()
  const { lang } = useLanguage()
  // conteúdo textual vem do dicionário de tradução (i18n/translations.js), indexado
  // pela mesma posição no array — posição/geometria continuam vindo de data/runes.js
  const runeText = RUNE_TEXT[index]
  const kicker = runeText?.kicker ? runeText.kicker[lang] ?? runeText.kicker.pt : null
  const lines = runeText ? (runeText.lines[lang] ?? runeText.lines.pt) : ['', '']
  const seed = seeded(index * 3.7)
  const x = side === 0 ? 0 : side * (3.4 + seeded(index * 5.1) * 1.4)
  const z = zoneZ + offset
  const rotY = side === 0 ? 0 : -side * (0.28 + seeded(index * 2.3) * 0.18)
  const tilt = (seeded(index * 7.9) - 0.5) * 0.08
  const phase = seed * Math.PI * 2
  const [near, setNear] = useState(false)
  const wasNear = useRef(false)

  useFrame(({ clock }) => {
    const avatarZ = posRef?.current?.z ?? 0
    const isNear = Math.abs(avatarZ - z) < VISIBLE_RANGE
    if (isNear !== wasNear.current) {
      wasNear.current = isNear
      setNear(isNear)
    }
    // O <Text> do drei/troika usa por padrão um MeshBasicMaterial — ele NÃO tem
    // uniform "emissive"/"emissiveIntensity" (isso só existe em materiais PBR
    // como MeshStandardMaterial). Setar material-emissiveIntensity nele fazia o
    // Three.js lançar "Cannot read properties of undefined (reading 'value')"
    // dentro de refreshMaterialUniforms EM TODO FRAME — e exceções repetidas a
    // 60fps são catastroficamente caras, foi isso que travava a cena inteira
    // (não era peso de geometria/luz). Em vez disso, anima a própria cor do
    // material (suportada nativamente), interpolando entre um vermelho escuro
    // e um vermelho vivo — mesmo efeito de "brasa pulsando", sem uniform extra.
    if (isNear && glowRef.current?.material) {
      const t = clock.getElapsedTime()
      const mix = 0.5 + Math.sin(t * 0.9 + phase) * 0.4
      glowRef.current.material.color.copy(GLOW_TMP.lerpColors(GLOW_LOW, GLOW_HIGH, mix))
    }
  })

  return (
    <group position={[x, -7.3, z]} rotation={[tilt, rotY, 0]}>
      {/* sem castShadow/receiveShadow: sombra dinâmica em ~20 pedras é o item mais
          caro do frame em mobile, e aqui não acrescenta leitura — a pedra já lê
          por silhueta e luz emissiva própria */}
      <mesh geometry={SLAB_GEOMETRY} scale={1.35}>
        {/* Cor mais clara que o preto original (#1b1611) + emissive fraco: a pedra
            muito escura, no fog denso e longe das pointLight principais (que ficam
            em y=-5, a pedra em y=-7.3), lia como invisível contra o fundo — "as
            runas não aparecem" era isso, não um bug de posição/lógica (confirmado
            trocando a cor por verde-teste e vendo a pedra aparecer certinha no
            lugar esperado). Primeira correção (#4a3a2e + emissive 0.2) ainda se
            perdia contra o vermelho saturado das pointLight da cena — subiu o
            emissive e trocou o tom pra âmbar/dourado (combina com a escritura
            "em brasa" das runas), bem mais forte que o resto da pedra pra
            garantir leitura mesmo de longe/sem luz direta. */}
        <meshStandardMaterial
          color="#6b5440"
          emissive="#8a5a2a"
          emissiveIntensity={1.1}
          roughness={0.78}
          metalness={0.12}
        />
      </mesh>
      {/* texto (SDF, caro) só existe enquanto o avatar está perto — reduz de ~54
          pra poucas instâncias ativas por frame, sem desmontar/remontar a runa.
          z=0.2: 3a causa real por trás de "as runas não estão aparecendo" (as
          duas primeiras eram de cor/contraste, corrigidas acima). O <Text>
          renderizava perfeito (confirmado via debug: instanceCount batendo com
          os glifos, visible=true) mas ficava OCLUSO DENTRO da própria pedra —
          a face frontal da laje, depois do scale 1.35 do <mesh>, fica em
          z≈0.1485 (metade da depth 0.22 do ExtrudeGeometry, já centrada), e o
          texto estava em z=0.13, ligeiramente atrás dessa superfície. Empurrado
          pra z=0.2, bem na frente da face real da pedra. */}
      {near && (
        <>
          {kicker && (
            <Text
              font={FONT_MEDIUM}
              fontSize={0.15}
              color="#C9A227"
              anchorX="center"
              anchorY="middle"
              position={[0, 0.78, 0.2]}
              letterSpacing={0.08}
            >
              {kicker}
            </Text>
          )}
          <Text
            ref={glowRef}
            font={FONT_BOLD}
            fontSize={0.32}
            maxWidth={2.7}
            lineHeight={1.25}
            color="#E8A23A"
            anchorX="center"
            anchorY="middle"
            textAlign="center"
            position={[0, kicker ? 0.28 : 0.45, 0.2]}
          >
            {lines[0]}
          </Text>
          <Text
            font={FONT_BOLD}
            fontSize={0.32}
            maxWidth={2.7}
            lineHeight={1.25}
            color="#E8A23A"
            anchorX="center"
            anchorY="middle"
            textAlign="center"
            position={[0, kicker ? -0.18 : -0.05, 0.2]}
          >
            {lines[1]}
          </Text>
        </>
      )}
    </group>
  )
}

export default function RuneStones({ posRef }) {
  const runes = useMemo(
    () =>
      RUNES.map((r, i) => ({
        ...r,
        key: i,
        zoneZ: Z[r.zone] ?? 0,
      })),
    []
  )

  return (
    <group>
      {runes.map((r) => (
        <Rune
          key={r.key}
          index={r.key}
          zoneZ={r.zoneZ}
          offset={r.offset}
          side={r.side}
          posRef={posRef}
        />
      ))}
    </group>
  )
}
