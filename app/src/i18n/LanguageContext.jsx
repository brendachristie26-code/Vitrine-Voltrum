import { createContext, useContext, useEffect, useState } from 'react'
import { LANGS } from './translations'

const STORAGE_KEY = 'voltrum-lang'

// Detecta idioma só na primeira visita (sem preferência salva ainda): usa o idioma
// do navegador do visitante como melhor palpite, mas sempre deixa a pessoa trocar
// depois pelo seletor — isso nunca é a decisão final, só o ponto de partida.
function detectInitialLang() {
  if (typeof window === 'undefined') return 'pt'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved && LANGS.includes(saved)) return saved
  } catch {
    // localStorage pode falhar (modo privado, etc.) — segue sem persistência
  }
  const nav = (navigator.language || navigator.userLanguage || 'pt').toLowerCase()
  if (nav.startsWith('es')) return 'es'
  if (nav.startsWith('pt')) return 'pt'
  if (nav.startsWith('en')) return 'en'
  // visitante de outro idioma (fr, de, etc.) → inglês é a aposta mais segura pro
  // público internacional de freelas (PeoplePerHour/Contra)
  return 'en'
}

const LanguageContext = createContext({ lang: 'pt', setLang: () => {} })

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectInitialLang)

  function setLang(next) {
    if (!LANGS.includes(next)) return
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // best-effort — se não conseguir salvar, só não persiste entre visitas
    }
  }

  // mantém <html lang="..."> coerente com o idioma ativo (acessibilidade/SEO)
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : 'en'
    }
  }, [lang])

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>
}

// useT: helper pra pegar o texto do idioma ativo de uma entrada { pt, en, es }.
// Uso: const t = useT(); t(UI.callWhatsapp)
export function useLanguage() {
  return useContext(LanguageContext)
}

export function useT() {
  const { lang } = useContext(LanguageContext)
  return (entry) => (entry ? entry[lang] ?? entry.pt : '')
}
