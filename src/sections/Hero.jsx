import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Img from '../components/Img.jsx'
import useMediaQuery from '../lib/useMediaQuery.js'
import { useScrollTo } from '../lib/SmoothScroll.jsx'
import { CTA_LABEL, waLink } from '../data/site.js'

const EASE = [0.22, 1, 0.36, 1]
const rise = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE },
})

// posição de cada letra (Bricolage Grotesque 800, corpo 200)
const LETTERS = [['P', -7], ['A', 124], ['D', 265], ['I', 394], ['L', 444], ['H', 544], ['A', 680]]

// Nome em contorno, subindo letra por letra. A máscara apaga o miolo, onde a fonte tem traços sobrepostos.
function Word() {
  return (
    <svg className="hero__word" viewBox="-4 -4 820 142" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
      <defs>
        {LETTERS.map(([letter, x], i) => (
          <mask key={i} id={`letter-${i}`} maskUnits="userSpaceOnUse" x="-20" y="-20" width="860" height="180">
            <rect x="-20" y="-20" width="860" height="180" fill="#fff" />
            <text x={x} y="133" fill="#000">{letter}</text>
          </mask>
        ))}
      </defs>
      {LETTERS.map(([letter, x], i) => (
        <motion.g key={i} initial={{ y: 150 }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.25 + i * 0.07, ease: EASE }}>
          <text x={x} y="133" mask={`url(#letter-${i})`}>{letter}</text>
        </motion.g>
      ))}
    </svg>
  )
}

export default function Hero() {
  const scrollTo = useScrollTo()
  const ref = useRef(null)
  const reduced = useReducedMotion()
  // no celular a foto da piscina (horizontal) vira quase só céu: usa uma vertical
  const portrait = useMediaQuery('(max-aspect-ratio: 4/5)')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const drift = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])

  return (
    <section ref={ref} className="hero">
      <motion.div className="hero__photo" style={reduced ? undefined : { y: drift }}>
        <motion.div initial={{ scale: 1.14 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease: EASE }}>
          {portrait ? (
            <Img name="casacor-banheiro" alt="Banheiro assinado por Michelle Padilha na CASACOR Pernambuco 2025" sizes="150vw" priority />
          ) : (
            <Img name="casa-piscina" alt="Piscina, deck e jantar aberto para o jardim em casa projetada por Michelle Padilha" sizes="(max-aspect-ratio: 1/1) 180vw, 100vw" priority />
          )}
        </motion.div>
      </motion.div>
      <div className="hero__scrim" />
      {/* ocupa só o espaço que sobra acima do texto, para nunca cruzar o título */}
      <div className="hero__stage"><Word /></div>

      <div className="hero__content">
        <div className="hero__text">
          <motion.p className="hero__note" {...rise(0.2)}>Arquiteta com duas participações na CASACOR Pernambuco</motion.p>
          <motion.h1 className="hero__title" {...rise(0.3)}>
            Casas e apartamentos que nascem <em>da sua rotina.</em>
          </motion.h1>
          <motion.p className="hero__lead" {...rise(0.4)}>
            Projeto, reforma, ambientação e obra no Recife, na Praia dos Carneiros e em Gravatá. Você vê tudo em 3D antes da obra.
          </motion.p>
          <motion.div className="hero__buttons" {...rise(0.5)}>
            <a className="btn pill" href={waLink()} target="_blank" rel="noreferrer">{CTA_LABEL}<i aria-hidden="true">↗</i></a>
            <button className="hero__link" onClick={() => scrollTo('projetos')}>Ver projetos</button>
          </motion.div>
        </div>
        <motion.p className="hero__credit" {...rise(0.7)}>
          <Link to="/projetos/casa-area-de-lazer">Casa com área de lazer <span aria-hidden="true">→</span></Link>
        </motion.p>
      </div>
    </section>
  )
}
