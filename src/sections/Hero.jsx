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

// Foto em cartão arredondado. Ao rolar, o cartão encolhe e duas fotos entram pelas laterais.
export default function Hero() {
  const scrollTo = useScrollTo()
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const narrow = useMediaQuery('(max-width: 760px)')
  // no celular a foto da piscina (horizontal) vira quase só céu: usa uma vertical
  const portrait = useMediaQuery('(max-aspect-ratio: 4/5)')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const scale = useTransform(scrollYProgress, [0, 0.8], [1, narrow ? 0.84 : 0.46])
  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])
  const textY = useTransform(scrollYProgress, [0, 0.3], [0, 90])
  const leftX = useTransform(scrollYProgress, [0.05, 0.8], ['-62vw', '0vw'])
  const rightX = useTransform(scrollYProgress, [0.05, 0.8], ['62vw', '0vw'])
  const still = reduced

  return (
    <section ref={ref} className={`hero ${still ? 'hero--still' : ''}`}>
      <div className="hero__stage">
        {!narrow && !still && (
          <>
            <motion.div className="hero__side hero__side--left" style={{ x: leftX }} aria-hidden="true">
              <Img name="cozinha-marmore" alt="" sizes="20vw" />
            </motion.div>
            <motion.div className="hero__side hero__side--right" style={{ x: rightX }} aria-hidden="true">
              <Img name="boaviagem-suite" alt="" sizes="20vw" />
            </motion.div>
          </>
        )}

        <motion.div className="hero__card" style={still ? undefined : { scale }}>
          <motion.div className="hero__photo" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease: EASE }}>
            {portrait ? (
              <Img name="casacor-banheiro" alt="Banheiro assinado por Michelle Padilha na CASACOR Pernambuco 2025" sizes="150vw" priority />
            ) : (
              <Img name="casa-piscina" alt="Piscina, deck e jantar aberto para o jardim em casa projetada por Michelle Padilha" sizes="100vw" priority />
            )}
          </motion.div>
          <div className="hero__scrim" />
        </motion.div>

        <motion.div className="hero__content" style={still ? undefined : { opacity: textOpacity, y: textY }}>
          <div className="hero__text">
            <motion.p className="hero__note" {...rise(0.2)}>Arquiteta com duas participações na CASACOR Pernambuco</motion.p>
            <motion.h1 className="hero__title" {...rise(0.3)}>
              Casas e apartamentos que nascem da sua rotina.
            </motion.h1>
          </div>
          <div className="hero__side-text">
            <motion.p className="hero__lead" {...rise(0.4)}>
              Projeto, reforma, ambientação e obra no Recife, na Praia dos Carneiros e em Gravatá. Você vê tudo em 3D antes da obra.
            </motion.p>
            <motion.div className="hero__buttons" {...rise(0.5)}>
              <a className="btn pill" href={waLink()} target="_blank" rel="noreferrer">{CTA_LABEL}<i aria-hidden="true">↗</i></a>
              <button className="btn hero__ghost" onClick={() => scrollTo('projetos')}>Ver projetos</button>
            </motion.div>
          </div>
          <motion.p className="hero__credit" {...rise(0.7)}>
            <Link to="/projetos/casa-area-de-lazer">Casa com área de lazer <span aria-hidden="true">→</span></Link>
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
