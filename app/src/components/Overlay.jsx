import './Overlay.css'

// Overlay: só a nav fixa agora (marca, link pra trabalhos, WhatsApp). A copy
// institucional que antes vivia em painéis HTML (.ov-block, ativados por zona) foi
// toda pra dentro do mundo 3D como placas de pedra gravadas (scene/RuneStone.jsx) —
// Christie pediu algo "mágico" em vez de texto flutuando por cima da cena.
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
    </div>
  )
}
