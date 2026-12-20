import { WHATSAPP_LINK } from '../data.js'

export default function Hero() {
  return (
    <section className="hero" id="topo">
      <div className="container hero__inner">
        <p className="eyebrow hero__eyebrow">Lotes Comerciais na</p>

        <h1 className="hero__title" aria-label="Pacaembu">
          {'PACAEMBU'.split('').map((l, i) => (
            <span key={i} style={{ animationDelay: `${0.15 + i * 0.09}s` }}>
              {l}
            </span>
          ))}
        </h1>

        <div className="hero__place">
          <i /> <span>Taubaté - SP</span> <i />
        </div>

        <p className="hero__lead">
          Terrenos de <strong>450m²</strong> em um bairro planejado, prontos para receber o seu
          negócio. Parcelado em até <strong>180 vezes</strong>, direto da loteadora.
        </p>

        <div className="hero__actions">
          <a className="btn btn--gold" href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
            Falar no WhatsApp
          </a>
          <a className="btn btn--ghost" href="#sobre">
            Conhecer o projeto
          </a>
        </div>

        <div className="hero__frame">
          <img src="/images/hero.jpg" alt="Casas do bairro Pacaembu em Taubaté" />
          <div className="hero__shine" />
          <div className="hero__badge">
            <span>Bairro</span>
            <strong>em desenvolvimento</strong>
          </div>
        </div>
      </div>

      <a href="#sobre" className="scroll-hint" aria-label="Rolar para baixo">
        <span />
      </a>
    </section>
  )
}
