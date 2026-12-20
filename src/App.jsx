import Background from './components/Background.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Business from './components/Business.jsx'
import Lot from './components/Lot.jsx'
import Conditions from './components/Conditions.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { WHATSAPP_LINK } from './data.js'

export default function App() {
  return (
    <>
      <Background />
      <Header />
      <main>
        <Hero />
        <About />
        <Business />
        <Lot />
        <Conditions />
        <Contact />
      </main>
      <Footer />
      <a className="fab" href={WHATSAPP_LINK} target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.5 3.5A11 11 0 0 0 3.2 17.2L2 22l4.9-1.3A11 11 0 1 0 20.5 3.5zM12 20a8.9 8.9 0 0 1-4.5-1.2l-.3-.2-2.9.8.8-2.8-.2-.3A8.9 8.9 0 1 1 12 20zm4.9-6.6c-.3-.1-1.6-.8-1.8-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.6 0a7.3 7.3 0 0 1-3.6-3.1c-.3-.5.3-.5.8-1.5a.5.5 0 0 0 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.900 11.900 0 0 0 4.600 4.100c1.700.7 2.400.8 3.200.7a2.700 2.700 0 0 0 1.800-1.300 2.200 2.200 0 0 0 .2-1.300c-.1-.1-.3-.2-.6-.3z" />
        </svg>
      </a>
    </>
  )
}
