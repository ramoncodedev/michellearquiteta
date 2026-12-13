import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Heading from '../components/Heading.jsx'
import Reveal from '../components/Reveal.jsx'
import Img from '../components/Img.jsx'
import { SHOWS } from '../data/site.js'

const EASE = [0.22, 1, 0.36, 1]

// foto que se abre de baixo para cima quando entra na tela
function Photo({ name, alt, sizes, className, delay = 0 }) {
  return (
    <motion.figure className={className} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.2 }}>
      <motion.div
        variants={{ hidden: { clipPath: 'inset(100% 0 0 0)' }, shown: { clipPath: 'inset(0% 0 0 0)' } }}
        transition={{ duration: 1.1, delay, ease: EASE }}
      >
        <Img name={name} alt={alt} sizes={sizes} />
      </motion.div>
    </motion.figure>
  )
}

export default function Shows() {
  const [main, ...others] = SHOWS

  return (
    <section id="casacor" className="shows section">
      <div className="shows__grid">
        <Photo className="shows__main" name={main.image} alt={main.alt} sizes="(max-width: 900px) 50vw, 55vw" />
        <Photo className="shows__side" name="casacor-banheiro" alt="Banheiro do térreo no Sementes de Amanhã, com espelhos orgânicos e plantas" sizes="(max-width: 900px) 50vw, 40vw" delay={0.15} />
        <div className="shows__head">
          <Heading title="CASACOR e mídia" />
        </div>
        <Reveal className="shows__text">
          <h3>{main.name}</h3>
          <p>{main.detail} Assinatura solo.</p>
          <Link className="textlink" to={`/projetos/${main.slug}`}>Ver o projeto →</Link>
        </Reveal>
      </div>

      <ul className="shows__more">
        {others.map((show) => (
          <Reveal as="li" key={show.name}>
            {show.image ? (
              <span className="shows__thumb"><Img name={show.image} alt={show.alt} sizes="120px" /></span>
            ) : (
              <span className="shows__thumb shows__thumb--year" aria-hidden="true">{show.year}</span>
            )}
            <div>
              <h3>{show.name}</h3>
              <p>{show.detail}</p>
              {show.slug && <Link className="textlink" to={`/projetos/${show.slug}`}>Ver o projeto →</Link>}
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
