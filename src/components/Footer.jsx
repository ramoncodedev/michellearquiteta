import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { INSTAGRAM, PHONE_LABEL, PLACES, waLink } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="footer block block--olive">
      <p className="footer__big">Projetos pensados <em>para você</em></p>
      <div className="footer__grid">
        <Logo />
        <div>
          <h2>Contato</h2>
          <a href={waLink()} target="_blank" rel="noreferrer">WhatsApp {PHONE_LABEL}</a>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer">@michellepadilhaarquitetura</a>
        </div>
        <div>
          <h2>Onde tenho projetos</h2>
          <p>{PLACES.join(', ')}</p>
        </div>
        <div>
          <h2>Navegar</h2>
          <Link to="/">Início</Link>
          <Link to="/projetos">Todos os projetos</Link>
        </div>
      </div>
      <p className="footer__legal">© {new Date().getFullYear()} Michelle Padilha Arquitetura, Recife/PE.</p>
    </footer>
  )
}
