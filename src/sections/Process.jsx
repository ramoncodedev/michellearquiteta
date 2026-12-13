import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Img from '../components/Img.jsx'
import Reveal from '../components/Reveal.jsx'
import useMediaQuery from '../lib/useMediaQuery.js'
import { PROCESS } from '../data/site.js'

// foto com um leve deslocamento dentro da moldura enquanto a página rola
function Photo({ name, alt, still }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])
  return (
    <span ref={ref} className="flow__photo">
      <motion.span style={still ? undefined : { y, scale: 1.12 }}>
        <Img name={name} alt={alt} sizes="(max-width: 900px) 80vw, 25vw" />
      </motion.span>
    </span>
  )
}

export default function Process() {
  const reduced = useReducedMotion()
  const mobile = useMediaQuery('(max-width: 900px)')

  return (
    <section id="processo" className="section">
      <Reveal className="flow__head">
        <h2 className="title title--md">Do traço à sua casa</h2>
        <p className="lead">Da primeira conversa até o ambiente pronto, em quatro etapas.</p>
      </Reveal>

      {/* no celular vira carrossel de arrastar */}
      <ol className="flow">
        {PROCESS.map((s, i) => (
          <Reveal as="li" key={s.step} delay={mobile ? 0 : i * 0.08} amount={0.1}>
            <Photo name={s.image} alt={s.alt} still={reduced || mobile} />
            <h3><span>{i + 1}</span>{s.title}</h3>
            <p>{s.text}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
