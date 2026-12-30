import { useEffect, useRef, useState } from 'react'
import { useT } from '../i18n/LanguageContext'
import { FLOAT_STATS } from '../i18n/translations'
import { countProjects } from '../data/projects'
import './FloatStats.css'

// FloatStats: ideia da Christie — "conforme for descendo a página, vai
// aparecendo 32 sistemas, desce 08 clientes, desce 23 produtos, desce 5 anos".
// Fica fixo na lateral direita (onde sobrava o "buraco" vazio em telas largas)
// e troca de número conforme a seção correspondente da home passa pelo centro
// da tela — nunca as 4 juntas, uma de cada vez, amarrado ao scroll real.
//
// Cada stat tem um "gatilho" (<FloatStatTrigger>) plantado dentro da seção da
// home que ela representa (prova→total, entregues, produtos, sobre→5 anos).
// Um único IntersectionObserver com rootMargin que cria uma faixa fina no
// centro do viewport decide qual gatilho está "ativo" agora. Ao trocar, o
// número sai (fade+slide down) e o novo entra (fade+slide up) — nunca um pulo
// seco — e cada troca reinicia o count-up daquele valor do zero até o alvo.

const TRIGGER_IDS = FLOAT_STATS.map((_, i) => `fs-${i}`)

// Registro simples de callbacks por id, pra FloatStatTrigger (plantado dentro
// de cada <section> da home) avisar o FloatStats (fixo, fora do fluxo normal)
// sem precisar de contexto/Redux pra uma única flag de "ativo".
const listeners = new Set()
function notify(id) {
  listeners.forEach((fn) => fn(id))
}

export function FloatStatTrigger({ index }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) notify(TRIGGER_IDS[index])
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 } // faixa fina no centro da tela
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [index])
  return <span ref={ref} className="fs-trigger" aria-hidden="true" />
}

function useCountUp(target, active, duration = 900) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!active) { setValue(0); return }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target)
      return
    }
    let raf
    const start = performance.now()
    function tick(now) {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(eased * target))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, target, duration])
  return value
}

function ActiveStat({ index }) {
  const t = useT()
  const stat = FLOAT_STATS[index]
  const target = stat.count ? countProjects(stat.count) : parseInt(stat.value, 10)
  const value = useCountUp(target, true)
  const padded = String(value).padStart(2, '0')
  return (
    <div className="float-stat is-active">
      <span className="float-stat-value">{padded}</span>
      <span className="float-stat-label">{t(stat.label)}</span>
    </div>
  )
}

export default function FloatStats() {
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    const fn = (id) => setActiveId(id)
    listeners.add(fn)
    return () => listeners.delete(fn)
  }, [])

  const activeIndex = activeId ? TRIGGER_IDS.indexOf(activeId) : -1

  return (
    <div className="float-stats" aria-hidden="true">
      {activeIndex >= 0 && <ActiveStat key={activeIndex} index={activeIndex} />}
    </div>
  )
}
