import { useEffect, useRef } from 'react'
import './AmbientField.css'

// AmbientField: canvas 2D fixo atrás de todo o conteúdo — pontos finos que
// derivam devagar e se conectam por uma linha quando o mouse (ou toque) chega
// perto. Existe pra preencher o espaço vazio que sobra à direita da coluna de
// texto em telas largas (vídeo da Christie: "coloca alguma coisa, alguma
// interação, sei lá" — o cursor sozinho num campo escuro enorme). Canvas 2D
// puro, sem lib, ~60 pontos no máximo: leve o bastante pra não reintroduzir o
// peso que a cena 3D tinha.
const DOT_COLOR = 'rgba(237, 234, 227, 0.85)'
const LINE_COLOR = 'rgba(212, 41, 28, 1)'
const CURSOR_RADIUS = 220
const DOT_SPACING = 90 // px entre pontos da grade base (densidade)

export default function AmbientField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    let dots = []
    let mouse = { x: -9999, y: -9999 }
    let raf

    function buildDots() {
      const cols = Math.ceil(width / DOT_SPACING) + 1
      const rows = Math.ceil(height / DOT_SPACING) + 1
      dots = []
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          dots.push({
            baseX: i * DOT_SPACING + (j % 2 === 0 ? 0 : DOT_SPACING / 2),
            baseY: j * DOT_SPACING,
            phase: Math.random() * Math.PI * 2,
          })
        }
      }
    }

    function resize() {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildDots()
    }

    function onMove(e) {
      // canvas é position:fixed cobrindo a viewport inteira, então as
      // coordenadas do mouse na página já batem direto com o canvas —
      // sem precisar compensar scroll.
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    function onTouch(e) {
      if (!e.touches || !e.touches[0]) return
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.touches[0].clientX - rect.left
      mouse.y = e.touches[0].clientY - rect.top
    }
    function onLeave() {
      mouse.x = -9999
      mouse.y = -9999
    }

    function tick(time) {
      ctx.clearRect(0, 0, width, height)
      const t = time * 0.0006

      for (const d of dots) {
        // leve deriva orgânica (não é grade estática) — cada ponto "respira"
        const x = d.baseX + Math.sin(t + d.phase) * 6
        const y = d.baseY + Math.cos(t + d.phase) * 6
        d.x = x
        d.y = y
      }

      // conecta pontos próximos ao cursor com uma linha que desvanece pela distância
      for (const d of dots) {
        const dx = d.x - mouse.x
        const dy = d.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < CURSOR_RADIUS) {
          const alpha = 1 - dist / CURSOR_RADIUS
          ctx.strokeStyle = LINE_COLOR.replace('1)', `${alpha * 0.9})`)
          ctx.lineWidth = 1.4
          ctx.beginPath()
          ctx.moveTo(mouse.x, mouse.y)
          ctx.lineTo(d.x, d.y)
          ctx.stroke()
        }
      }

      ctx.fillStyle = DOT_COLOR
      for (const d of dots) {
        const dx = d.x - mouse.x
        const dy = d.y - mouse.y
        const near = Math.sqrt(dx * dx + dy * dy) < CURSOR_RADIUS
        ctx.beginPath()
        ctx.arc(d.x, d.y, near ? 2.4 : 1.6, 0, Math.PI * 2)
        ctx.fill()
      }

      raf = requestAnimationFrame(tick)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('touchmove', onTouch, { passive: true })
    window.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('touchmove', onTouch)
      window.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <canvas className="ambient-field" ref={canvasRef} aria-hidden="true" />
}
