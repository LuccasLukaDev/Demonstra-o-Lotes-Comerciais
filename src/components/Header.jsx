import { useEffect, useState } from 'react'
import { PHONE_DISPLAY, WHATSAPP_LINK } from '../data.js'

const CRECI = 'CRECI-170118-F'

const links = [
  ['#sobre', 'O Projeto'],
  ['#comercio', 'Comércio'],
  ['#lote', 'O Lote'],
  ['#condicoes', 'Condições'],
  ['#contato', 'Contato'],
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <a href="#topo" className="brand" onClick={() => setOpen(false)}>
          <span className="brand__mark">P</span>
          <span className="brand__text">
            <strong>Pacaembu</strong>
            <small>Taubaté · SP</small>
            <small className="brand__creci">{CRECI}</small>
          </span>
        </a>

        <nav className={`nav ${open ? 'nav--open' : ''}`}>
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="btn btn--gold btn--sm nav__cta"
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
          >
            {PHONE_DISPLAY}
          </a>
        </nav>

        <button
          className={`burger ${open ? 'burger--open' : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menu"
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}