import './StaticFallback.css'

// StaticFallback: mesma copy institucional da experiência 3D, em página normal com
// scroll comum — só entra em cena quando o navegador não suporta WebGL (raro: alguns
// navegadores corporativos antigos, contexto indisponível). Sem isso, quem cai aqui
// via App.jsx (hasWebGL() === false) não teria como "andar" e ficaria numa tela
// vazia/quebrada.
export default function StaticFallback() {
  return (
    <div className="sf-page">
      <nav className="sf-nav">
        <div className="sf-brand"><span className="sf-mark" />VOLTRUM</div>
        <div className="sf-nav-links">
          <a className="sf-nav-link" href="./trabalhos.html">Ver todos os trabalhos ↗</a>
        </div>
        <a className="sf-btn" href="https://wa.me/5511927390383?text=Quero%20conversar%20com%20a%20Voltrum" target="_blank" rel="noopener">
          Chama no WhatsApp
        </a>
      </nav>

      <section className="sf-block sf-hero">
        <div className="sf-eyebrow"><span className="sf-line" />VOLTRUM — UMA PESSOA, VÁRIOS SISTEMAS</div>
        <h1>A maioria promete tecnologia. Eu <em>entrego</em> o código rodando.</h1>
        <p className="sf-lede">
          Sem equipe comercial, sem proposta de 40 slides. <strong>Christie</strong> projeta, programa e sobe o
          sistema.
        </p>
      </section>

      <section className="sf-block">
        <div className="sf-kicker"><span className="sf-line" />PROVA, NÃO PROMESSA</div>
        <h2>Isso não é um mockup. São 32 sistemas de verdade, no ar.</h2>
        <p>Cada número que você vai ver daqui pra frente é um sistema real, rodando — não protótipo de slide.</p>
        <a className="sf-link-arrow" href="./trabalhos.html">ver a lista completa, com link de cada um →</a>
      </section>

      <section className="sf-block">
        <div className="sf-kicker"><span className="sf-line" />PROJETOS ENTREGUES</div>
        <h2>Negócio local que virou presença digital de verdade.</h2>
        <p>Site que o cliente abre no celular e mostra pro amigo.</p>
        <a className="sf-link-arrow" href="./trabalhos.html">ver os 8 entregues →</a>
      </section>

      <section className="sf-block">
        <div className="sf-kicker"><span className="sf-line" />ECOSSISTEMA VOLTRUM</div>
        <h2>Produto próprio. Ninguém pediu, eu quis construir.</h2>
        <p>23 sistemas de uso diário, nascidos de problema real — meu ou de quem eu atendo.</p>
        <a className="sf-link-arrow" href="./trabalhos.html">ver os 23 em detalhe →</a>
      </section>

      <section className="sf-block">
        <div className="sf-kicker"><span className="sf-line" />CONCEITOS & EXPERIMENTOS</div>
        <h2>O que ainda tá em teste.</h2>
        <p>Protótipo e material de prospecção — não é produto comercial fechado.</p>
      </section>

      <section className="sf-block sf-center">
        <div className="sf-kicker"><span className="sf-line" />QUEM FAZ ISSO</div>
        <h2>Não tem agência atrás disso. Sou eu, escrevendo o código, de São Paulo.</h2>
        <p>
          Vim do monitoramento — 5 anos olhando Zabbix, Datadog, Grafana, vendo sistema quebrar e tendo que
          descobrir por quê, em tempo real, sem desculpa. Hoje escrevo o backend, desenho a tela, subo no
          servidor e ainda respondo no WhatsApp quando dá problema.
        </p>
        <div className="sf-sig">Christie <span>Voltrum · Mogi das Cruzes / São Paulo</span></div>
      </section>

      <section className="sf-block sf-center sf-contact">
        <div className="sf-kicker"><span className="sf-line" />FALA COMIGO</div>
        <h2>Você provavelmente não sabe ainda o que dá pra automatizar no seu negócio.</h2>
        <p>A conversa começa aí — sem jargão.</p>
        <a className="sf-btn sf-btn-lg" href="https://wa.me/5511927390383" target="_blank" rel="noopener">
          Chamar no WhatsApp ↗
        </a>
      </section>
    </div>
  )
}
