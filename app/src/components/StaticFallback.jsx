import { useT, useLanguage } from '../i18n/LanguageContext'
import { UI, FALLBACK, WHATSAPP_URL, EMAIL, PROFILE_URL } from '../i18n/translations'
import LanguageSwitch from '../i18n/LanguageSwitch'
import './StaticFallback.css'

// StaticFallback: mesma copy institucional da experiência 3D, em página normal com
// scroll comum — só entra em cena quando o navegador não suporta WebGL (raro: alguns
// navegadores corporativos antigos, contexto indisponível). Sem isso, quem cai aqui
// via App.jsx (hasWebGL() === false) não teria como "andar" e ficaria numa tela
// vazia/quebrada.
//
// Pequeno helper pra renderizar **negrito** vindo do dicionário sem precisar de
// markdown completo — só o caso usado em FALLBACK.heroLede.
function withBold(text) {
  const parts = text.split('**')
  return parts.map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part))
}

export default function StaticFallback() {
  const t = useT()
  const { lang } = useLanguage()
  const isPt = lang === 'pt'

  return (
    <div className="sf-page">
      <nav className="sf-nav">
        <div className="sf-brand"><span className="sf-mark" />VOLTRUM</div>
        <div className="sf-nav-links">
          <a className="sf-nav-link" href="./trabalhos.html">{t(UI.seeAllWork)}</a>
        </div>
        <div className="sf-nav-right">
          <LanguageSwitch />
          {isPt ? (
            <a className="sf-btn" href={WHATSAPP_URL} target="_blank" rel="noopener">
              {t(UI.callWhatsapp)}
            </a>
          ) : (
            <>
              <a className="sf-btn" href={`mailto:${EMAIL}`}>{t(UI.emailMe)}</a>
              {PROFILE_URL && (
                <a className="sf-btn sf-btn-ghost" href={PROFILE_URL} target="_blank" rel="noopener">
                  {t(UI.hireOnPph)}
                </a>
              )}
            </>
          )}
        </div>
      </nav>

      <section className="sf-block sf-hero">
        <div className="sf-eyebrow"><span className="sf-line" />{t(FALLBACK.eyebrow)}</div>
        <h1>{t(FALLBACK.heroH1Before)}<em>{t(FALLBACK.heroH1Em)}</em>{t(FALLBACK.heroH1After)}</h1>
        <p className="sf-lede">{withBold(t(FALLBACK.heroLede))}</p>
      </section>

      <section className="sf-block">
        <div className="sf-kicker"><span className="sf-line" />{t(FALLBACK.provaKicker)}</div>
        <h2>{t(FALLBACK.provaH2)}</h2>
        <p>{t(FALLBACK.provaP)}</p>
        <a className="sf-link-arrow" href="./trabalhos.html">{t(UI.seeFullList)}</a>
      </section>

      <section className="sf-block">
        <div className="sf-kicker"><span className="sf-line" />{t(FALLBACK.entreguesKicker)}</div>
        <h2>{t(FALLBACK.entreguesH2)}</h2>
        <p>{t(FALLBACK.entreguesP)}</p>
        <a className="sf-link-arrow" href="./trabalhos.html">{t(UI.see8Delivered)}</a>
      </section>

      <section className="sf-block">
        <div className="sf-kicker"><span className="sf-line" />{t(FALLBACK.produtoKicker)}</div>
        <h2>{t(FALLBACK.produtoH2)}</h2>
        <p>{t(FALLBACK.produtoP)}</p>
        <a className="sf-link-arrow" href="./trabalhos.html">{t(UI.see23InDetail)}</a>
      </section>

      <section className="sf-block">
        <div className="sf-kicker"><span className="sf-line" />{t(FALLBACK.experimentosKicker)}</div>
        <h2>{t(FALLBACK.experimentosH2)}</h2>
        <p>{t(FALLBACK.experimentosP)}</p>
      </section>

      <section className="sf-block sf-center">
        <div className="sf-kicker"><span className="sf-line" />{t(FALLBACK.sobreKicker)}</div>
        <h2>{t(FALLBACK.sobreH2)}</h2>
        <p>{t(FALLBACK.sobreP)}</p>
        <div className="sf-sig">{t(FALLBACK.sigName)} <span>{t(FALLBACK.sigRole)}</span></div>
      </section>

      <section className="sf-block sf-center sf-contact">
        <div className="sf-kicker"><span className="sf-line" />{t(FALLBACK.contatoKicker)}</div>
        <h2>{t(FALLBACK.contatoH2)}</h2>
        <p>{t(FALLBACK.contatoP)}</p>
        {isPt ? (
          <a className="sf-btn sf-btn-lg" href={WHATSAPP_URL} target="_blank" rel="noopener">
            {t(UI.callWhatsappLg)}
          </a>
        ) : (
          <div className="sf-contact-actions">
            <a className="sf-btn sf-btn-lg" href={`mailto:${EMAIL}`}>{t(UI.emailMe)}</a>
            {PROFILE_URL && (
              <a className="sf-btn sf-btn-lg sf-btn-ghost" href={PROFILE_URL} target="_blank" rel="noopener">
                {t(UI.hireOnPph)}
              </a>
            )}
          </div>
        )}
      </section>
    </div>
  )
}
