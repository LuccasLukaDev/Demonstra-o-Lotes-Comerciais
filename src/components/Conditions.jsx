import Reveal from './Reveal.jsx'
import { useInView, useCountUp } from '../hooks.js'
import { WHATSAPP_LINK } from '../data.js'

export default function Conditions() {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const n = useCountUp(180, inView, 2600)

  return (
    <section className="section section--alt" id="condicoes">
      <div className="container">
        <Reveal className="cond">
          <div className="cond__inner" ref={ref}>
            <p className="eyebrow">Condições</p>
            <div className="cond__row">
              <span className="cond__pre">
                Parcelado
                <br />
                em até
              </span>
              <span className="cond__num">{n}</span>
              <span className="cond__post">vezes</span>
            </div>

            <div className="ribbon">
              <span>Direto da Loteadora!</span>
            </div>

            <p className="cond__note">
              Fale com a nossa equipe para conhecer valores, entrada e disponibilidade dos lotes.
            </p>
            <a className="btn btn--dark" href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
              Simular meu lote
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
