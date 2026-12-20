import Reveal from './Reveal.jsx'

const perks = [
  ['Terreno amplo', 'Espaço para loja, estacionamento e futura expansão.'],
  ['Localização estratégica', 'Em frente às residências do próprio bairro.'],
  ['Direto da loteadora', 'Sem intermediários na negociação.'],
]

export default function Lot() {
  return (
    <section className="section" id="lote">
      <div className="container lot">
        <Reveal className="lot__media">
          <div className="lot__img">
            <img src="/images/lote.jpg" alt="Lote comercial de 450m²" loading="lazy" />
            <div className="lot__tag">
              450<span>m²</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150} className="lot__text">
          <p className="eyebrow">O Lote</p>
          <h2 className="title">
            450m² para construir <em>do jeito que você quer</em>
          </h2>
          <ul className="perks">
            {perks.map(([t, d]) => (
              <li key={t}>
                <span className="perks__dot" />
                <div>
                  <strong>{t}</strong>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
