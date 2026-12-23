import './Overlay.css'

export default function Overlay() {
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
            Ver todos os trabalhos ↗
          </a>
        </div>
        <a className="ov-btn" href="https://wa.me/5511927390383?text=Quero%20conversar%20com%20a%20Voltrum" target="_blank" rel="noopener">
          Chama no WhatsApp
        </a>
      </nav>

      <section className="ov-block ov-hero" data-zone="entrada">
        <div className="ov-eyebrow"><span className="ov-line" />VOLTRUM — UMA PESSOA, VÁRIOS SISTEMAS</div>
        <h1>
          <span className="l1">A maioria promete tecnologia.</span>
          <span className="l2">Eu <em>entrego</em> o código</span>
          <span className="l3">rodando.</span>
        </h1>
        <p className="ov-lede">
          Sem equipe comercial, sem proposta de 40 slides. <strong>Christie</strong> projeta, programa e sobe o
          sistema — role a página e atravesse o santuário onde cada sistema vive.
        </p>
        <div className="ov-scrolldown">↓ role para entrar — tem algo observando</div>
      </section>

      <section className="ov-block ov-right" data-zone="prova">
        <div className="ov-kicker"><span className="ov-line" />PROVA, NÃO PROMESSA</div>
        <h2>Isso não é um mockup. São 32 sistemas de verdade, no ar.</h2>
        <p>Cada número que você vai ver daqui pra frente é um sistema real, rodando — não protótipo de slide.</p>
        <a className="ov-link-arrow" href="./trabalhos.html">ver a lista completa, com link de cada um →</a>
      </section>

      <section className="ov-block ov-left" data-zone="entregues">
        <div className="ov-kicker"><span className="ov-line" />PROJETOS ENTREGUES</div>
        <h2>Negócio local que virou presença digital de verdade.</h2>
        <p>Site que o cliente abre no celular e mostra pro amigo.</p>
        <a className="ov-link-arrow" href="./trabalhos.html">ver os 8 entregues →</a>
      </section>

      <section className="ov-block ov-right" data-zone="produtos">
        <div className="ov-kicker"><span className="ov-line" />ECOSSISTEMA VOLTRUM</div>
        <h2>Produto próprio. Ninguém pediu, eu quis construir.</h2>
        <p>23 sistemas de uso diário, nascidos de problema real — meu ou de quem eu atendo.</p>
        <a className="ov-link-arrow" href="./trabalhos.html">ver os 23 em detalhe →</a>
      </section>

      <section className="ov-block ov-left" data-zone="experimentos">
        <div className="ov-kicker"><span className="ov-line" />CONCEITOS & EXPERIMENTOS</div>
        <h2>O que ainda tá em teste.</h2>
        <p>Protótipo e material de prospecção — não é produto comercial fechado.</p>
      </section>

      <section className="ov-block ov-center" data-zone="sobre">
        <div className="ov-kicker"><span className="ov-line" />QUEM FAZ ISSO</div>
        <h2>Não tem agência atrás disso. Sou eu, escrevendo o código, de São Paulo.</h2>
        <p>
          Vim do monitoramento — 5 anos olhando Zabbix, Datadog, Grafana, vendo sistema quebrar e tendo que
          descobrir por quê, em tempo real, sem desculpa. Hoje escrevo o backend, desenho a tela, subo no
          servidor e ainda respondo no WhatsApp quando dá problema.
        </p>
        <div className="ov-sig">Christie <span>Voltrum · Mogi das Cruzes / São Paulo</span></div>
      </section>

      <section className="ov-block ov-center ov-contact" data-zone="contato">
        <div className="ov-kicker"><span className="ov-line" />FALA COMIGO</div>
        <h2>Você provavelmente não sabe ainda o que dá pra automatizar no seu negócio.</h2>
        <p>A conversa começa aí — sem jargão.</p>
        <a className="ov-btn ov-btn-lg" href="https://wa.me/5511927390383" target="_blank" rel="noopener">
          Chamar no WhatsApp ↗
        </a>
      </section>
    </div>
  )
}
