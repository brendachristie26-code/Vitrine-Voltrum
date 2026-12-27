import { useT, useLanguage } from '../i18n/LanguageContext'
import { UI, WHATSAPP_URL, EMAIL, PROFILE_URL } from '../i18n/translations'
import LanguageSwitch from '../i18n/LanguageSwitch'
import './Overlay.css'

// Overlay: só a nav fixa agora (marca, link pra trabalhos, WhatsApp, seletor de
// idioma). A copy institucional que antes vivia em painéis HTML (.ov-block, ativados
// por zona) foi toda pra dentro do mundo 3D como placas de pedra gravadas
// (scene/RuneStone.jsx) — Christie pediu algo "mágico" em vez de texto flutuando
// por cima da cena.
//
// CTA de contato muda com o idioma: em PT é WhatsApp (como sempre foi — público
// local). Em EN/ES, clientes de fora (PeoplePerHour, Contra) não usam WhatsApp BR
// como primeiro contato, então o botão principal vira e-mail; se/quando a Christie
// tiver um link de perfil nessas plataformas (ver PROFILE_URL em translations.js),
// ele aparece como segundo botão ao lado.
export default function Overlay() {
  const t = useT()
  const { lang } = useLanguage()
  const isPt = lang === 'pt'

  return (
    <div className="overlay">
      <nav className="ov-nav">
        <div className="ov-brand"><span className="ov-mark" />VOLTRUM</div>
        <div className="ov-nav-links">
          <a className="ov-nav-link" href="./trabalhos.html">
            <span className="ov-critter" aria-hidden="true">
              <span className="ov-critter-eyes">
                <span className="ov-critter-eye" />
                <span className="ov-critter-eye" />
              </span>
              <span className="ov-critter-mouth" />
            </span>
            {t(UI.seeAllWork)}
          </a>
        </div>
        <div className="ov-nav-right">
          <LanguageSwitch />
          {isPt ? (
            <a className="ov-btn" href={WHATSAPP_URL} target="_blank" rel="noopener">
              {t(UI.callWhatsapp)}
            </a>
          ) : (
            <>
              <a className="ov-btn" href={`mailto:${EMAIL}`}>
                {t(UI.emailMe)}
              </a>
              {PROFILE_URL && (
                <a className="ov-btn ov-btn-ghost" href={PROFILE_URL} target="_blank" rel="noopener">
                  {t(UI.hireOnPph)}
                </a>
              )}
            </>
          )}
        </div>
      </nav>
    </div>
  )
}
