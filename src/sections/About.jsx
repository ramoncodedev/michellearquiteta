import Reveal from '../components/Reveal.jsx'
import Img from '../components/Img.jsx'
import { CTA_LABEL, PILLARS, PLACES, waLink } from '../data/site.js'

export default function About() {
  return (
    <section id="sobre" className="about block block--olive">
      <div className="about__text">
        <Reveal>
          <h2 className="title title--md">Sua rotina, seu desenho</h2>
          <p className="about__big">Antes de escolher um revestimento, eu entendo como você acorda, cozinha, trabalha e recebe.</p>
          <p className="lead">
            Sou Michelle Padilha, arquiteta no Recife. Gosto de projetos que dão leveza à rotina e de áreas que viram lugar para construir memórias.
          </p>
        </Reveal>
        <Reveal className="about__pillars" amount="some">
          {PILLARS.map((p) => (
            <div key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </Reveal>
        <Reveal>
          <p className="about__places"><strong>Onde tenho projetos:</strong> {PLACES.join(', ')}.</p>
          <a className="btn btn--gold" href={waLink()} target="_blank" rel="noreferrer">{CTA_LABEL}</a>
        </Reveal>
      </div>
      <div className="about__media">
        <Img name="michelle-pb" alt="Retrato da arquiteta Michelle Padilha" sizes="(max-width: 900px) 100vw, 45vw" />
      </div>
    </section>
  )
}
