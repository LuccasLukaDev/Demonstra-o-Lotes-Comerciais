import Reveal from './Reveal.jsx'
import { useInView, useCountUp } from '../hooks.js'
import { highlights } from '../data.js'

function Stat({ value, suffix, label }) {
  const [ref, inView] = useInView({ threshold: 0.5 })
  const n = useCountUp(value, inView)
  return (
    <div className="stat" ref={ref}>
      <div className="stat__value">
        {n}
        <span>{suffix}</span>
      </div>
      <div className="stat__label">{label}</div>
    </div>
  )
}

export default function About() {
  return (
    <section className="section" id="sobre">
      <div className="container about">
        <Reveal className="about__text">
          <p className="eyebrow">O Projeto</p>
          <h2 className="title">
            Um bairro novo, com <em>espaço para o seu negócio</em> crescer
          </h2>
          <p>
            O Pacaembu, em Taubaté, nasce com ruas amplas, casas já entregues e moradores chegando.
            Isso significa clientes por perto desde o primeiro dia e um comércio local que ainda
            está sendo construído.
          </p>
          <p>
            Os lotes comerciais são a chance de ocupar um ponto estratégico antes que a região
            esteja totalmente consolidada, com negociação direta com a loteadora.
          </p>
        </Reveal>

        <div className="stats">
          {highlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 120}>
              <Stat {...h} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
