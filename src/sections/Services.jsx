import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Heading from '../components/Heading.jsx'
import Img from '../components/Img.jsx'
import { CTA_LABEL, SERVICES, waLink } from '../data/site.js'

const TONES = ['olive', 'sand', 'gold']

// Cards que se empilham: cada um gruda no topo e os anteriores encolhem um pouco
function Card({ service, index, progress }) {
  const reduced = useReducedMotion()
  const depth = SERVICES.length - 1 - index
  const scale = useTransform(progress, [index / SERVICES.length, 1], [1, 1 - depth * 0.025])

  return (
    <li className="stack__item" style={{ '--i': index }}>
      <motion.article className={`svc svc--${TONES[index % TONES.length]}`} style={reduced ? undefined : { scale }}>
        <div className="svc__text">
          <h3>{service.title}</h3>
          <p>{service.text}</p>
        </div>
        <div className="svc__media">
          <Img name={service.image} alt={`Projeto de Michelle Padilha: ${service.title.toLowerCase()}`} sizes="(max-width: 900px) 100vw, 55vw" />
        </div>
      </motion.article>
    </li>
  )
}

export default function Services() {
  const list = useRef(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ['start start', 'end end'] })

  return (
    <section id="servicos" className="section">
      <Heading title="O que eu faço" />
      <ol ref={list} className="stack">
        {SERVICES.map((service, i) => (
          <Card key={service.title} service={service} index={i} progress={scrollYProgress} />
        ))}
      </ol>
      <a className="btn btn--dark svc__cta" href={waLink()} target="_blank" rel="noreferrer">{CTA_LABEL}</a>
    </section>
  )
}
