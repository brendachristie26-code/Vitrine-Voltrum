import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import Scene from './scene/Scene'
import SceneBoundary, { hasWebGL } from './scene/SceneBoundary'
import Overlay from './components/Overlay'

function App() {
  const progressRef = useRef(0)
  const [webglOk] = useState(() => {
    if (typeof window === 'undefined') return false
    return hasWebGL()
  })

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    })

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
      blocks.forEach((el) => {
        const rect = el.getBoundingClientRect()
        const blockCenter = rect.top + rect.height / 2
        const dist = Math.abs(blockCenter - center)
        const t = Math.min(1, Math.max(0, (dist - fadeRange) / (vh * 0.5)))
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

  return (
    <div className="app-root">
      {webglOk && (
        <div className="canvas-fixed">
          <SceneBoundary>
            <Scene progressRef={progressRef} />
          </SceneBoundary>
        </div>
      )}
      <div className="scroll-spacer">
        <Overlay />
      </div>
    </div>
  )
}

export default App
