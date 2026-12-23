import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import Scene from './scene/Scene'
import SceneBoundary, { hasWebGL } from './scene/SceneBoundary'
import Overlay from './components/Overlay'
import ExploreUI from './components/ExploreUI'

function App() {
  const progressRef = useRef(0)
  const joystickRef = useRef({ x: 0, y: 0 })
  const lenisRef = useRef(null)
  const [webglOk] = useState(() => {
    if (typeof window === 'undefined') return false
    return hasWebGL()
  })
  const [exploring, setExploring] = useState(false)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    })
    lenisRef.current = lenis

    // Sem isso, o texto de cada seção (.ov-block, 100vh, centralizado) fica fixo na
    // tela durante toda a travessia da zona 3D correspondente — zonas com muitas
    // instalações (ex: "produtos", 23 projetos) deixam o texto HTML competindo com o
    // texto 3D pelo mesmo espaço visual o tempo todo. Aqui cada bloco some conforme
    // se afasta do centro da viewport, só ficando nítido perto da entrada na zona.
    const blocks = Array.from(document.querySelectorAll('.ov-block'))
    const FADE_RANGE_RATIO = 0.42

    function updateFade() {
      const vh = window.innerHeight
      const center = vh / 2
      const fadeRange = vh * FADE_RANGE_RATIO

      // Primeiro acha qual bloco está mais perto do centro da viewport — só ELE pode
      // ficar com opacidade plena. Isso evita que dois blocos vizinhos fiquem ambos
      // legíveis ao mesmo tempo quando um deles é mais alto que 100vh (texto longo
      // empurra o centro do bloco pra fora da janela normal de fade do vizinho,
      // mas sem essa exclusividade os dois podiam cruzar o limiar juntos e sobrepor
      // o texto na tela — bug visto ao vivo pela Christie).
      let closest = null
      let closestDist = Infinity
      const dists = blocks.map((el) => {
        const rect = el.getBoundingClientRect()
        const blockCenter = rect.top + rect.height / 2
        const dist = Math.abs(blockCenter - center)
        if (dist < closestDist) {
          closestDist = dist
          closest = el
        }
        return { el, blockCenter, dist }
      })

      dists.forEach(({ el, blockCenter, dist }) => {
        const effectiveDist = el === closest ? dist : Math.max(dist, fadeRange)
        const t = Math.min(1, Math.max(0, (effectiveDist - fadeRange) / (vh * 0.5)))
        const opacity = 1 - t
        el.style.opacity = opacity.toFixed(3)
        el.style.transform = `translateY(${(blockCenter > center ? 1 : -1) * t * 18}px)`
        el.style.pointerEvents = opacity > 0.15 ? 'auto' : 'none'
      })
    }

    function raf(time) {
      lenis.raf(time)
      const max = document.documentElement.scrollHeight - window.innerHeight
      progressRef.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      updateFade()
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [])

  function toggleExplore() {
    setExploring((prev) => {
      const next = !prev
      // No modo Explorar a página não deve rolar (o avatar anda livremente, não o
      // scroll) — trava o Lenis e o próprio documento; ao sair, destrava e devolve
      // o controle ao fluxo normal de scroll-trilho.
      if (lenisRef.current) {
        if (next) lenisRef.current.stop()
        else lenisRef.current.start()
      }
      document.body.style.overflow = next ? 'hidden' : ''
      if (next) joystickRef.current = { x: 0, y: 0 }
      return next
    })
  }

  return (
    <div className="app-root">
      {webglOk && (
        <div className="canvas-fixed">
          <SceneBoundary>
            <Scene progressRef={progressRef} exploring={exploring} joystickRef={joystickRef} />
          </SceneBoundary>
        </div>
      )}
      <div className="scroll-spacer" style={{ visibility: exploring ? 'hidden' : 'visible' }}>
        <Overlay />
      </div>
      {webglOk && (
        <ExploreUI exploring={exploring} onToggle={toggleExplore} joystickRef={joystickRef} />
      )}
    </div>
  )
}

export default App
