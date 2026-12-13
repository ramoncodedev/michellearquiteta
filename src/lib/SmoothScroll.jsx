import { createContext, useCallback, useContext, useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

const ScrollContext = createContext(() => {})
export const useScrollTo = () => useContext(ScrollContext)

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1 })
    lenisRef.current = lenis
    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const scrollTo = useCallback((id, immediate = false) => {
    const el = id ? document.getElementById(id) : null
    const top = el ? el.getBoundingClientRect().top + window.scrollY - 68 : 0
    if (lenisRef.current) {
      lenisRef.current.resize()
      lenisRef.current.scrollTo(top, { immediate, force: true })
    } else {
      window.scrollTo(0, top)
    }
  }, [])

  // Nova rota: volta ao topo, ou vai até a âncora
  useEffect(() => {
    if (!hash) return scrollTo(null, true)
    const t = setTimeout(() => scrollTo(hash.slice(1)), 120)
    return () => clearTimeout(t)
  }, [pathname, hash, scrollTo])

  return <ScrollContext.Provider value={scrollTo}>{children}</ScrollContext.Provider>
}
