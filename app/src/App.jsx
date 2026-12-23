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

    function raf(time) {
      lenis.raf(time)
      const max = document.documentElement.scrollHeight - window.innerHeight
      progressRef.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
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
