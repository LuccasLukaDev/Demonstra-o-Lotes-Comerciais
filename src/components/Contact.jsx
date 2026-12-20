import Reveal from './Reveal.jsx'
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_LINK } from '../data.js'

export default function Contact() {
  return (
    <section className="section" id="contato">
      <div className="container">
        <Reveal className="contact">
          <svg className="contact__phone" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
          </svg>
          <p className="eyebrow">Contato</p>
          <h2 className="title">
            Garanta o seu <em>ponto comercial</em>
          </h2>
          <a className="contact__number" href={`tel:${PHONE_TEL}`}>
            {PHONE_DISPLAY}
          </a>
          <div className="hero__actions">
            <a className="btn btn--gold" href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
              Chamar no WhatsApp
            </a>
            <a className="btn btn--ghost" href={`tel:${PHONE_TEL}`}>
              Ligar agora
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
