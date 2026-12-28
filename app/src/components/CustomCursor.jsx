import { useEffect, useRef } from 'react'
import './CustomCursor.css'

// CustomCursor: ponto fino + aro que segue o mouse, cresce sobre links/cards.
// Só ativa em dispositivos com mouse de verdade (pointer: fine) — em touch
// não faz sentido e nunca aparece, então não compete com o toque no celular.
export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    let ringX = window.innerWidth / 2
    let ringY = window.innerHeight / 2
    let targetX = ringX
    let targetY = ringY
    let raf

    function onMove(e) {
      targetX = e.clientX
      targetY = e.clientY
      dot.style.transform = `translate(${targetX}px, ${targetY}px)`
    }

    // o aro segue com um lerp suave (atraso proposital) — o ponto é instantâneo,
    // o aro "persegue": é essa defasagem que dá a sensação de peso/presença
    function tick() {
      ringX += (targetX - ringX) * 0.18
      ringY += (targetY - ringY) * 0.18
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`
      raf = requestAnimationFrame(tick)
    }

    function onOver(e) {
      if (e.target.closest('a, button, [role="button"]')) {
        document.documentElement.classList.add('cursor-active')
      }
    }
    function onOut(e) {
      if (e.target.closest('a, button, [role="button"]')) {
        document.documentElement.classList.remove('cursor-active')
      }
    }

    document.documentElement.classList.add('has-custom-cursor')
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
    raf = requestAnimationFrame(tick)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor', 'cursor-active')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div className="cc-dot" ref={dotRef} aria-hidden="true" />
      <div className="cc-ring" ref={ringRef} aria-hidden="true" />
    </>
  )
}
