import { useEffect, useRef } from 'react'
import { useT } from '../i18n/LanguageContext'
import { FLOAT_STATS } from '../i18n/translations'
import './FloatStats.css'

// FloatStats: as 4 estatísticas reais da Voltrum soltas no espaço vazio à
// direita da seção "prova" — o buraco que o vídeo da Christie mostrou (cursor
// sozinho num campo escuro enorme em telas largas). Cada número já existe em
// algum lugar da copy (ver i18n/translations.js FLOAT_STATS); aqui ganham
// destaque visual próprio e reagem de leve ao mouse (parallax raso, cada
// cartão se move numa velocidade um pouco diferente — não é tudo junto).
// Só aparece em telas largas (CSS esconde abaixo de ~1100px, onde não sobra
// espaço: ver FloatStats.css) — em telas estreitas o espaço já não existe.
export default function FloatStats() {
  const t = useT()
  const containerRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = containerRef.current
    if (!el) return

    function onMove(e) {
      const { innerWidth, innerHeight } = window
      const px = e.clientX / innerWidth - 0.5
      const py = e.clientY / innerHeight - 0.5
      el.style.setProperty('--px', px.toFixed(3))
      el.style.setProperty('--py', py.toFixed(3))
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div className="float-stats" ref={containerRef} aria-hidden="true">
      {FLOAT_STATS.map((s, i) => (
        <div className="float-stat" key={s.value} style={{ '--depth': i + 1 }}>
          <span className="float-stat-value">{s.value}</span>
          <span className="float-stat-label">{t(s.label)}</span>
        </div>
      ))}
    </div>
  )
}
