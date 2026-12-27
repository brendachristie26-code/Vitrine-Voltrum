import { LANGS, LANG_LABELS } from './translations'
import { useLanguage } from './LanguageContext'
import './LanguageSwitch.css'

// LanguageSwitch: seletor PT/EN/ES visível e explícito no header — pedido direto da
// Christie ("deixar a minha página com um botão bem explícito pt-br e en, e outras
// línguas") pra clientes de PeoplePerHour/Contra (majoritariamente EN, com ES também
// comum) conseguirem ler o site antes de chamar ela pra um projeto.
export default function LanguageSwitch({ className = '' }) {
  const { lang, setLang } = useLanguage()

  return (
    <div className={`lang-switch ${className}`} role="group" aria-label="Idioma / Language / Idioma">
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          className={`lang-switch-btn${lang === code ? ' is-active' : ''}`}
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
        >
          {LANG_LABELS[code]}
        </button>
      ))}
    </div>
  )
}
