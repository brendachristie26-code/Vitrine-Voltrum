import { useRef, useState } from 'react'
import Scene from './scene/Scene'
import SceneBoundary, { hasWebGL } from './scene/SceneBoundary'
import Overlay from './components/Overlay'
import ExploreUI from './components/ExploreUI'
import StaticFallback from './components/StaticFallback'
import { LanguageProvider } from './i18n/LanguageContext'

// App: a experiência é o personagem andando pelo santuário desde o carregamento —
// não há mais scroll-trilho nem botão para "ativar" a exploração (ver histórico:
// era um modo opcional, Christie pediu pra virar a própria home). Ao alcançar o
// portal no fim do percurso, navega para trabalhos.html.
function App() {
  const joystickRef = useRef({ x: 0, y: 0 })
  const posRef = useRef({ x: 0, z: 6 })
  const [webglOk] = useState(() => {
    if (typeof window === 'undefined') return false
    return hasWebGL()
  })
  const [leaving, setLeaving] = useState(false)

  function handleEnterPortal() {
    setLeaving(true)
    // pequeno delay só pra dar tempo do fade (ov-portal-fade) ser percebido antes da
    // navegação — a troca de página em si é imediata depois disso
    setTimeout(() => {
      window.location.href = './trabalhos.html'
    }, 550)
  }

  // Sem WebGL (navegador antigo, contexto indisponível) não dá pra andar pela cena —
  // mostra a mesma copy institucional como página estática simples, com link direto
  // pros trabalhos, em vez de uma experiência quebrada.
  if (!webglOk) {
    return (
      <LanguageProvider>
        <StaticFallback />
      </LanguageProvider>
    )
  }

  return (
    <LanguageProvider>
      <div className="app-root">
        <div className={`canvas-fixed${leaving ? ' ov-portal-fade' : ''}`}>
          <SceneBoundary>
            <Scene joystickRef={joystickRef} posRef={posRef} onEnterPortal={handleEnterPortal} />
          </SceneBoundary>
        </div>
        <Overlay />
        <ExploreUI joystickRef={joystickRef} />
      </div>
    </LanguageProvider>
  )
}

export default App
