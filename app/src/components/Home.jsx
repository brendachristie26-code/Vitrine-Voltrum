import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { useT, useLanguage } from '../i18n/LanguageContext'
import { UI, FALLBACK, WHATSAPP_URL, EMAIL, PROFILE_URL, MARQUEE_ITEMS, MECH, SKILLS, NEXT_CARDS } from '../i18n/translations'
import LanguageSwitch from '../i18n/LanguageSwitch'
import CustomCursor from './CustomCursor'
import AmbientField from './AmbientField'
import FloatStats, { FloatStatTrigger } from './FloatStats'
import { byCategory, countProjects, HIGHLIGHTED_PRODUCTS } from '../data/projects'
import { initOwnerModeFromUrl, trackEvent } from '../lib/tracking'
import './Home.css'

// Assinatura no console pra quem for espiar o código (dev curioso, recrutador,
// cliente técnico) — mostra cuidado mesmo onde quase ninguém olha.
if (typeof window !== 'undefined' && !window.__voltrumSigned) {
  window.__voltrumSigned = true
  console.log(
    '%cVOLTRUM%c\nconstruído à mão por Christie — github.com/brendachristie26-code',
    'color:#D4291C;font-weight:900;font-size:20px;font-family:monospace;letter-spacing:2px',
    'color:#9C968A;font-size:12px;font-family:monospace'
  )
}

// Home: substitui o antigo "modo Explorar" (React Three Fiber, avatar 3D controlável
// andando por um santuário com runas gravadas em pedra). Christie pediu pra tirar
// — "o jogo da página inicial está extremamente pesado" — e trocar por algo
// interativo mas leve, sem motor 3D/WebGL. Mantém a mesma copy institucional e a
// mesma estrutura de 7 zonas (entrada/prova/entregues/produtos/experimentos/
// sobre/contato) que existia nas runas (ver i18n/translations.js FALLBACK),
// só que como página normal com scroll, em vez de navegação 3D.
//
// "Elemento de profundidade real" + motion com propósito (em vez de 3D):
// 1. Scroll real controla o parallax do hero (não é decoração CSS fixa) —
//    translateY proporcional ao scroll, lido direto de window.scrollY.
// 2. Reveal por IntersectionObserver com stagger real por item (cada linha/card
//    de uma seção entra em tempos levemente diferentes, não um fade uniforme).
// 3. Os cards de projetos entregues reagem a hover/touch com tilt 3D via CSS transform
//    (pointer real, não troca de classe) — é a única "interação" tátil da home,
//    e aponta direto pra prova real (trabalhos.html).
// 4. Lenis pra smooth-scroll leve (já era dependência do projeto).

const DELIVERED = byCategory('entregue')
const PRODUCTS = byCategory('produto')
const EXPERIMENTS = byCategory('experimento')

// textos com total de projetos usam {n} em translations.js
const withCount = (text, n) => text.replace('{n}', n)

function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return [ref, visible]
}

// useCountUp: sobe de 0 até `target` só quando o elemento entra na tela, com
// easing (desacelera no fim) — não é um timer linear genérico. Respeita
// prefers-reduced-motion (mostra o valor final direto).
function useCountUp(target, duration = 1100) {
  const [ref, visible] = useReveal()
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!visible) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target)
      return
    }
    let raf
    const start = performance.now()
    function tick(now) {
      const elapsed = now - start
      const p = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - p, 3) // ease-out cubic
      setValue(Math.round(eased * target))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [visible, target, duration])
  return [ref, value]
}

function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const [ref, visible] = useReveal()
  return (
    <Tag
      ref={ref}
      className={`reveal${visible ? ' is-visible' : ''} ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

function SkillRow({ label, pct }) {
  const [ref, visible] = useReveal()
  return (
    <div ref={ref} className={`hm-skill-row${visible ? ' is-visible' : ''}`} style={{ '--pct': `${pct}%` }}>
      <div className="hm-skill-label"><span>{label}</span><span>{pct}%</span></div>
      <div className="hm-skill-bar"><div className="hm-skill-fill" /></div>
    </div>
  )
}

function FaqItem({ q, a, defaultOpen, onToggle, isOpen }) {
  return (
    <div className={`hm-faq-item${isOpen ? ' is-open' : ''}`}>
      <button type="button" className="hm-faq-q" onClick={onToggle}>
        <h3>{q}</h3>
        <span className="hm-faq-icon">+</span>
      </button>
      <div className="hm-faq-a"><p>{a}</p></div>
    </div>
  )
}

function TiltCard({ project, lang }) {
  const ref = useRef(null)

  function handleMove(e) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(700px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) translateZ(0)`
  }
  function handleLeave() {
    const el = ref.current
    if (el) el.style.transform = 'perspective(700px) rotateY(0deg) rotateX(0deg)'
  }
  function handleClick() {
    trackEvent({ eventType: 'card_click', projectName: project.name, projectCategory: project.category, page: 'home', lang })
  }

  return (
    <a
      ref={ref}
      className="feat-card"
      href={project.href || './trabalhos.html'}
      target={project.href ? '_blank' : undefined}
      rel="noopener"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={handleClick}
    >
      {project.shot ? (
        <img className="feat-card-shot" src={project.shot} alt="" width="800" height="500" loading="lazy" decoding="async" />
      ) : (
        // sem demo publicada: iniciais no lugar da captura
        <span className="feat-card-shot feat-card-mono" aria-hidden="true">
          {project.name.split(' ').slice(0, 2).map((w) => w[0]).join('')}
        </span>
      )}
      <span className="feat-card-num">{project.num}</span>
      <span className="feat-card-name">{project.name}</span>
      <span className="feat-card-tags">{project.tags}</span>
      {project.hook && <span className="feat-card-hook">{project.hook}</span>}
      <span className="feat-card-arrow">↗</span>
    </a>
  )
}

// Lista compacta dos sistemas de uma categoria, na mesma ordem de trabalhos.html
function SystemList({ projects, lang }) {
  return (
    <ul className="sys-list">
      {projects.map((p) => (
        <li key={p.num}>
          <a
            href={p.href || './trabalhos.html'}
            target={p.href ? '_blank' : undefined}
            rel="noopener"
            onClick={() => trackEvent({ eventType: 'card_click', projectName: p.name, projectCategory: p.category, page: 'home', lang })}
          >
            <span className="sys-num">{p.num}</span>
            <span className="sys-text">
              <span className="sys-name">{p.name}</span>
              <span className="sys-tags">{p.tags}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

function CardGrid({ projects, lang }) {
  return (
    <div className="feat-grid">
      {projects.map((p, i) => (
        <Reveal as="div" key={p.num} delay={(i % 2) * 90} className="feat-grid-item">
          <TiltCard project={p} lang={lang} />
        </Reveal>
      ))}
    </div>
  )
}

// Produtos: destaques em card com imagem; o botão abre a lista com os demais
function ProductShowcase({ projects, lang }) {
  const t = useT()
  const [open, setOpen] = useState(false)
  const btnRef = useRef(null)
  const highlighted = projects.filter((p) => HIGHLIGHTED_PRODUCTS.includes(p.num))
  const others = projects.filter((p) => !HIGHLIGHTED_PRODUCTS.includes(p.num))

  function toggle() {
    // ao recolher, a página encurta: mantém o botão na tela
    if (open) requestAnimationFrame(() => btnRef.current?.scrollIntoView({ block: 'center' }))
    setOpen(!open)
  }

  return (
    <>
      <CardGrid projects={highlighted} lang={lang} />
      {open && <SystemList projects={others} lang={lang} />}
      <button ref={btnRef} type="button" className="sys-more" aria-expanded={open} onClick={toggle}>
        {open ? t(UI.showLess) : withCount(t(UI.showMore), others.length)}
      </button>
    </>
  )
}

export default function Home() {
  const t = useT()
  const { lang } = useLanguage()
  const isPt = lang === 'pt'
  const heroRef = useRef(null)
  const [scrollY, setScrollY] = useState(0)

  // modo dono: lê ?voltrum_owner=<token> na URL e marca o navegador da Christie
  // pra parar de contar os próprios cliques de teste no painel de visitas
  useEffect(() => {
    initOwnerModeFromUrl()
  }, [])

  // smooth scroll leve (Lenis já era dependência do projeto) — melhora a
  // sensação de "motion com propósito" no scroll sem nenhum custo de WebGL
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.0, smoothWheel: true })
    let raf
    function loop(time) {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])

  // parallax real do hero: lido direto do scroll, não um CSS decorativo fixo
  useEffect(() => {
    function onScroll() {
      setScrollY(window.scrollY)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const [countRef, countValue] = useCountUp(countProjects('total'))

  const faqItems = [
    { q: t(FALLBACK.faqQ1), a: t(FALLBACK.faqA1) },
    { q: t(FALLBACK.faqQ2), a: t(FALLBACK.faqA2) },
    { q: t(FALLBACK.faqQ3), a: t(FALLBACK.faqA3) },
    { q: t(FALLBACK.faqQ4), a: t(FALLBACK.faqA4) },
    { q: t(FALLBACK.faqQ5), a: t(FALLBACK.faqA5) },
  ]
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className="home-page">
      <CustomCursor />
      <AmbientField />
      <FloatStats />
      <div className="hm-grain" aria-hidden="true" />
      <nav className="hm-nav">
        <div className="hm-brand"><span className="hm-mark" />VOLTRUM</div>
        <div className="hm-nav-links">
          <a className="hm-nav-link" href="./trabalhos.html" onClick={() => trackEvent({ eventType: 'card_click', projectName: 'ver_todos_trabalhos', page: 'home', lang })}>{t(UI.seeAllWork)}</a>
        </div>
        <div className="hm-nav-right">
          <LanguageSwitch />
          {isPt ? (
            <a className="hm-btn" href={WHATSAPP_URL} target="_blank" rel="noopener" onClick={() => trackEvent({ eventType: 'whatsapp_cta', page: 'home', lang })}><span className="hm-cta-full">{t(UI.callWhatsapp)}</span><span className="hm-cta-short">{t(UI.ctaShort)}</span></a>
          ) : (
            <>
              <a className="hm-btn" href={`mailto:${EMAIL}`}><span className="hm-cta-full">{t(UI.emailMe)}</span><span className="hm-cta-short">{t(UI.ctaShort)}</span></a>
              {PROFILE_URL && (
                <a className="hm-btn hm-btn-ghost" href={PROFILE_URL} target="_blank" rel="noopener">{t(UI.hireOnPph)}</a>
              )}
            </>
          )}
        </div>
      </nav>

      <header className="hm-hero" ref={heroRef}>
        <div className="hm-hero-bg" style={{ transform: `translateY(${scrollY * 0.18}px)` }} aria-hidden="true" />
        <div className="hm-hero-content">
          <div className="hm-eyebrow"><span className="hm-line" />{t(FALLBACK.eyebrow)}</div>
          <h1>{t(FALLBACK.heroH1Before)}<em className="hm-glow">{t(FALLBACK.heroH1Em)}</em>{t(FALLBACK.heroH1After)}</h1>
          <p className="hm-lede">{t(FALLBACK.heroLede).split('**').map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part))}</p>
          <div className="hm-hero-actions">
            {isPt ? (
              <a className="hm-btn hm-btn-lg" href={WHATSAPP_URL} target="_blank" rel="noopener" onClick={() => trackEvent({ eventType: 'whatsapp_cta', page: 'home', lang })}>{t(UI.callWhatsapp)}</a>
            ) : (
              <a className="hm-btn hm-btn-lg" href={`mailto:${EMAIL}`}>{t(UI.emailMe)}</a>
            )}
            <a className="hm-btn hm-btn-lg hm-btn-ghost" href="./trabalhos.html" onClick={() => trackEvent({ eventType: 'card_click', projectName: 'ver_todos_trabalhos', page: 'home', lang })}>{t(UI.heroSeeWork)}</a>
          </div>
        </div>
      </header>

      <div className="hm-marquee" aria-hidden="true">
        <div className="hm-marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      </div>

      <section className="hm-block hm-prova">
        <FloatStatTrigger index={0} />
        <Reveal as="div" className="hm-kicker"><span className="hm-line" />{t(FALLBACK.provaKicker)}</Reveal>
        <Reveal as="h2" delay={60}>
          {t(FALLBACK.provaH2Before)}
          <span className="hm-count" ref={countRef}>{countValue}</span>
          {t(FALLBACK.provaH2After)}
        </Reveal>
        <Reveal as="p" delay={120}>{t(FALLBACK.provaP)}</Reveal>
      </section>

      <section className="hm-block">
        <Reveal as="div" className="hm-kicker"><span className="hm-line" />{t(FALLBACK.processoKicker)}</Reveal>
        <Reveal as="h2" delay={60}>{t(FALLBACK.processoH2)}</Reveal>
        <Reveal as="p" delay={120}>{t(FALLBACK.processoP)}</Reveal>
        <div className="hm-process-grid">
          <Reveal as="div" delay={180} className="hm-process-step">
            <span className="hm-ps-n">01 — {isPt ? 'Diagnóstico' : lang === 'es' ? 'Diagnóstico' : 'Diagnosis'}</span>
            <h3>{t(FALLBACK.processo1Title)}</h3>
            <p>{t(FALLBACK.processo1Desc)}</p>
          </Reveal>
          <Reveal as="div" delay={260} className="hm-process-step">
            <span className="hm-ps-n">02 — {isPt ? 'Construção' : lang === 'es' ? 'Construcción' : 'Build'}</span>
            <h3>{t(FALLBACK.processo2Title)}</h3>
            <p>{t(FALLBACK.processo2Desc)}</p>
          </Reveal>
          <Reveal as="div" delay={340} className="hm-process-step">
            <span className="hm-ps-n">03 — {isPt ? 'Domínio' : lang === 'es' ? 'Dominio' : 'Ownership'}</span>
            <h3>{t(FALLBACK.processo3Title)}</h3>
            <p>{t(FALLBACK.processo3Desc)}</p>
          </Reveal>
        </div>
      </section>

      <section className="hm-mech">
        <Reveal as="div" className="hm-kicker"><span className="hm-line" />{t(MECH.kicker)}</Reveal>
        <Reveal as="h2" delay={60}>{t(MECH.h2)}</Reveal>
        <div className="hm-mech-cols">
          <Reveal as="p" delay={120}>{t(MECH.colLeft)}</Reveal>
          <Reveal as="p" delay={180}>
            {t(MECH.colRight).split('**').map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part))}
          </Reveal>
        </div>
      </section>

      <section className="hm-block hm-featured">
        <FloatStatTrigger index={1} />
        <Reveal as="div" className="hm-kicker"><span className="hm-line" />{t(FALLBACK.entreguesKicker)}</Reveal>
        <Reveal as="h2" delay={60}>{t(FALLBACK.entreguesH2)}</Reveal>
        <Reveal as="p" delay={120}>{t(FALLBACK.entreguesP)}</Reveal>
        <CardGrid projects={DELIVERED} lang={lang} />
        <Reveal as="a" delay={420} className="hm-link-arrow" href="./trabalhos.html">{withCount(t(UI.seeDelivered), DELIVERED.length)}</Reveal>
      </section>

      <section className="hm-block">
        <FloatStatTrigger index={2} />
        <Reveal as="div" className="hm-kicker"><span className="hm-line" />{t(FALLBACK.produtoKicker)}</Reveal>
        <Reveal as="h2" delay={60}>{t(FALLBACK.produtoH2)}</Reveal>
        <Reveal as="p" delay={120}>{withCount(t(FALLBACK.produtoP), PRODUCTS.length)}</Reveal>
        <ProductShowcase projects={PRODUCTS} lang={lang} />
        <Reveal as="a" delay={180} className="hm-link-arrow" href="./trabalhos.html">{withCount(t(UI.seeProductsInDetail), PRODUCTS.length)}</Reveal>
      </section>

      <section className="hm-block">
        <Reveal as="div" className="hm-kicker"><span className="hm-line" />{t(FALLBACK.experimentosKicker)}</Reveal>
        <Reveal as="h2" delay={60}>{t(FALLBACK.experimentosH2)}</Reveal>
        <Reveal as="p" delay={120}>{t(FALLBACK.experimentosP)}</Reveal>
        <SystemList projects={EXPERIMENTS} lang={lang} />
      </section>

      <section className="hm-block hm-center">
        <FloatStatTrigger index={3} />
        <Reveal as="div" className="hm-kicker"><span className="hm-line" />{t(FALLBACK.sobreKicker)}</Reveal>
        <Reveal as="h2" delay={60}>{t(FALLBACK.sobreH2)}</Reveal>
        <Reveal as="p" delay={120}>{t(FALLBACK.sobreP)}</Reveal>
        <Reveal as="div" delay={180} className="hm-sig">{t(FALLBACK.sigName)} <span>{t(FALLBACK.sigRole)}</span></Reveal>
        <div className="hm-skills">
          {SKILLS.map((s, i) => (
            <SkillRow key={i} label={t(s.label)} pct={s.pct} />
          ))}
        </div>
      </section>

      <section className="hm-block">
        <Reveal as="div" className="hm-kicker"><span className="hm-line" />{t(NEXT_CARDS.kicker)}</Reveal>
        <Reveal as="h2" delay={60}>{t(NEXT_CARDS.h2)}</Reveal>
        <div className="hm-next-grid">
          {NEXT_CARDS.cards.map((card, i) => (
            <Reveal
              as="a"
              key={i}
              delay={120 + i * 70}
              className="hm-next-card"
              href={`${WHATSAPP_URL.split('?')[0]}?text=${encodeURIComponent(t(card.msg))}`}
              target="_blank"
              rel="noopener"
              onClick={() => trackEvent({ eventType: 'whatsapp_cta', projectName: t(card.title), page: 'home', lang })}
            >
              <h3>{t(card.title)}</h3>
              <p>{t(card.desc)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="hm-block">
        <Reveal as="div" className="hm-kicker"><span className="hm-line" />{t(FALLBACK.faqKicker)}</Reveal>
        <Reveal as="h2" delay={60}>{t(FALLBACK.faqH2)}</Reveal>
        <Reveal as="p" delay={120}>{t(FALLBACK.faqP)}</Reveal>
        <Reveal as="div" delay={180} className="hm-faq-list">
          {faqItems.map((item, i) => (
            <FaqItem
              key={i}
              q={item.q}
              a={item.a}
              isOpen={openFaq === i}
              onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
            />
          ))}
        </Reveal>
      </section>

      <section className="hm-block hm-center hm-contact">
        <Reveal as="div" className="hm-kicker"><span className="hm-line" />{t(FALLBACK.contatoKicker)}</Reveal>
        <Reveal as="h2" delay={60}>{t(FALLBACK.contatoH2)}</Reveal>
        <Reveal as="p" delay={120}>{t(FALLBACK.contatoP)}</Reveal>
        <Reveal as="div" delay={180}>
          {isPt ? (
            <a className="hm-btn hm-btn-lg" href={WHATSAPP_URL} target="_blank" rel="noopener" onClick={() => trackEvent({ eventType: 'whatsapp_cta', page: 'home', lang })}>{t(UI.callWhatsappLg)}</a>
          ) : (
            <div className="hm-contact-actions">
              <a className="hm-btn hm-btn-lg" href={`mailto:${EMAIL}`}>{t(UI.emailMe)}</a>
              {PROFILE_URL && (
                <a className="hm-btn hm-btn-lg hm-btn-ghost" href={PROFILE_URL} target="_blank" rel="noopener">{t(UI.hireOnPph)}</a>
              )}
            </div>
          )}
        </Reveal>
      </section>
    </div>
  )
}
