import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from './Logo.jsx'
import { useScrollTo } from '../lib/SmoothScroll.jsx'
import { CTA_LABEL, NAV, waLink } from '../data/site.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const scrollTo = useScrollTo()
  const [scrolled, setScrolled] = useState(false)
  // transparente sobre a foto da hero
  const over = pathname === '/' && !scrolled && !open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.documentElement.classList.add('menu-open')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('menu-open')
    }
  }, [open])

  const go = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    // espera o menu soltar a trava de rolagem
    if (pathname === '/') setTimeout(() => scrollTo(id), 30)
    else navigate(`/#${id}`)
  }
  const links = NAV.map(({ id, label }) => (
    <a key={id} href={`/#${id}`} onClick={go(id)}>{label}</a>
  ))

  return (
    <header className={`header ${over ? 'header--over' : ''}`}>
      <Link to="/" className="header__brand" aria-label="Michelle Padilha Arquitetura, início" onClick={() => scrollTo(null)}>
        <Logo />
      </Link>
      <nav className="header__nav" aria-label="Principal">{links}</nav>
      <div className="header__actions">
        <a className="btn pill header__cta" href={waLink()} target="_blank" rel="noreferrer">Conversar<i aria-hidden="true">↗</i></a>
        <button className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu"
            className="menu"
            aria-label="Menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
          >
            {links}
            <a className="btn btn--gold" href={waLink()} target="_blank" rel="noreferrer">{CTA_LABEL}</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
