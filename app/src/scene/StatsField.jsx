import { Billboard, Text } from '@react-three/drei'
import { SECTIONS } from '../data/sections'

// StatsField: substitui as instalações de projeto individuais (removidas por
// ilegibilidade — 32 placas de texto se sobrepunham na cena). Em vez de nomear cada
// sistema aqui, mostra só números/estatísticas simples flutuando nas zonas
// correspondentes — a lista real e clicável de cada projeto vive em /trabalhos.html.
const Z = Object.fromEntries(SECTIONS.map((s) => [s.id, s.z]))

// Caminho absoluto ("/fonts/...") ignora o base relativo do Vite (vite.config.js:
// base: './', necessário porque o site vive em .../Vitrine-Voltrum/, não na raiz do
// domínio) — mesma classe de bug já corrigida em Avatar.jsx para o .glb do avatar.
const FONT_BOLD = `${import.meta.env.BASE_URL}fonts/archivo-800.woff`
const FONT_MEDIUM = `${import.meta.env.BASE_URL}fonts/archivo-500.woff`

const STATS = [
  { z: Z.entregues - 6, x: -5, y: 1.6, big: '08', small: 'PROJETOS\nENTREGUES', color: '#5FA86B' },
  { z: Z.entregues - 18, x: 5, y: -0.8, big: '03', small: 'NO AR\nAGORA', color: '#5FA86B' },
  { z: Z.produtos - 8, x: 5, y: 1.8, big: '23', small: 'SISTEMAS\nPRÓPRIOS', color: '#D4291C' },
  { z: Z.produtos - 22, x: -5, y: -0.6, big: '08', small: 'EM PRODUÇÃO\nREAL', color: '#D4291C' },
  { z: Z.experimentos - 4, x: 0, y: 1.2, big: '01', small: 'EM TESTE\nAGORA', color: '#C9A227' },
]

function StatMarker({ x, y, z, big, small, color }) {
  return (
    <Billboard position={[x, y, z]}>
      {/* font aponta pra um .woff local (public/fonts) — sem isso o <Text> do drei
          tenta resolver uma fonte do Google Fonts via rede (troika-three-text); se
          esse fetch falhar ou travar (rede instável, bloqueio, CDN fora do ar), o
          Suspense pai nunca resolve e a cena 3D INTEIRA some (bug real encontrado
          em produção: tela toda preta, sem ruínas nem luzes, mesmo fora do modo
          Explorar — rastreado até aqui). */}
      <Text font={FONT_BOLD} fontSize={1.1} color={color} anchorX="center" anchorY="middle">
        {big}
      </Text>
      <Text
        font={FONT_MEDIUM}
        fontSize={0.16}
        color="#9C968A"
        anchorX="center"
        anchorY="middle"
        position={[0, -0.85, 0]}
        lineHeight={1.3}
        textAlign="center"
      >
        {small}
      </Text>
    </Billboard>
  )
}

export default function StatsField() {
  return (
    <group>
      {STATS.map((s, i) => (
        <StatMarker key={i} {...s} />
      ))}
    </group>
  )
}
