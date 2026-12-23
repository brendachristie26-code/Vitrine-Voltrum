import { useRef, useState } from 'react'
import './ExploreUI.css'

// ExploreUI: joystick virtual (touch e mouse) pra andar pelo santuário. Não há mais
// toggle de entrar/sair — andar é a própria experiência da home (ver App.jsx) — só o
// controle de movimento permanece.
// joystickRef é lido diretamente por ExploreController a cada frame — não passa por
// state do React para não re-renderizar a 60fps. O visual do stick usa a ref do DOM
// diretamente pelo mesmo motivo.
export default function ExploreUI({ joystickRef }) {
  const [active, setActive] = useState(false)
  const baseRef = useRef(null)
  const stickRef = useRef(null)
  const originRef = useRef({ x: 0, y: 0 })

  function updateStick(touch) {
    const dx = touch.clientX - originRef.current.x
    const dy = touch.clientY - originRef.current.y
    const max = 42
    const len = Math.min(1, Math.hypot(dx, dy) / max)
    const angle = Math.atan2(dy, dx)
    const nx = Math.cos(angle) * len
    const ny = Math.sin(angle) * len
    joystickRef.current = { x: nx, y: ny }
    if (stickRef.current) {
      stickRef.current.style.transform = `translate(${nx * max}px, ${ny * max}px)`
    }
  }

  function startDrag(e) {
    const touch = e.touches ? e.touches[0] : e
    const rect = baseRef.current.getBoundingClientRect()
    originRef.current = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
    setActive(true)
    updateStick(touch)
  }

  function onMove(e) {
    if (!active) return
    const touch = e.touches ? e.touches[0] : e
    updateStick(touch)
  }

  function endDrag() {
    setActive(false)
    joystickRef.current = { x: 0, y: 0 }
    if (stickRef.current) stickRef.current.style.transform = 'translate(0, 0)'
  }

  return (
    <div
      className="explore-joystick"
      ref={baseRef}
      onMouseDown={startDrag}
      onMouseMove={onMove}
      onMouseUp={endDrag}
      onMouseLeave={endDrag}
      onTouchStart={startDrag}
      onTouchMove={onMove}
      onTouchEnd={endDrag}
    >
      <div className="explore-joystick-stick" ref={stickRef} />
    </div>
  )
}
