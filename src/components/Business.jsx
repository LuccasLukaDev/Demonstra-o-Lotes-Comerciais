import Reveal from './Reveal.jsx'
import { businesses } from '../data.js'

export default function Business() {
  return (
    <section className="section section--alt" id="comercio">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">Oportunidades</p>
          <h2 className="title">
            Qual negócio <em>cabe no seu lote?</em>
          </h2>
          <p className="section__sub">
            Alguns exemplos de comércios que fazem sentido em um bairro residencial em crescimento.
          </p>
        </Reveal>

        <div className="cards">
          {businesses.map((b, i) => (
            <Reveal key={b.key} delay={i * 110} className="card-wrap">
              <article className="card">
                <div className="card__img">
                  <img src={b.img} alt={b.title} loading="lazy" />
                </div>
                <div className="card__body">
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="note">* Imagens ilustrativas. Os usos permitidos dependem da regulamentação do loteamento.</p>
      </div>
    </section>
  )
}
