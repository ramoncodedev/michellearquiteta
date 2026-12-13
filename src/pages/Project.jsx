import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import Img from '../components/Img.jsx'
import Lightbox from '../components/Lightbox.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { PROJECTS, coverOf, findProject } from '../data/projects.js'
import { CTA_LABEL, waLink } from '../data/site.js'
import useSeo from '../lib/useSeo.js'
import NotFound from './NotFound.jsx'

export default function Project() {
  const { slug } = useParams()
  const project = findProject(slug)
  if (!project) return <NotFound />
  return <ProjectView key={slug} project={project} />
}

function ProjectView({ project }) {
  const [index, setIndex] = useState(null)
  useSeo(`/projetos/${project.slug}`)
  const i = PROJECTS.indexOf(project)
  const next = [1, 2].map((n) => PROJECTS[(i + n) % PROJECTS.length])
  const cover = coverOf(project)
  const images = [cover, ...project.images.filter((n) => n !== cover)]
  const message = `Olá Michelle! Vi o projeto "${project.title}" no site e quero conversar sobre o meu.`
  const cta = (
    <a className="btn btn--dark" href={waLink(message)} target="_blank" rel="noreferrer">{CTA_LABEL}</a>
  )
  const facts = [
    ['Local', project.place],
    ['Categoria', project.category],
    ['Imagens', project.kind],
    project.year && ['Mostra', project.year],
  ].filter(Boolean)

  return (
    <article className="section page project">
      <button className="project__cover" onClick={() => setIndex(0)} aria-label="Ampliar foto principal">
        <Img name={cover} alt={`${project.title}, ${project.place}`} sizes="100vw" priority />
      </button>

      <header className="project__head">
        <div>
          <Link className="textlink" to="/projetos">← Todos os projetos</Link>
          <h1 className="title title--md">{project.title}</h1>
          <p className="project__place">{project.place}</p>
          <p className="lead">{project.summary}</p>
          {cta}
        </div>
        <div>
          <dl className="project__facts">
            {facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <ul className="project__details">
            {project.details.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </div>
      </header>

      <div className="gallery">
        {images.slice(1).map((name, n) => (
          <Reveal key={name} className="gallery__item" amount="some">
            <button onClick={() => setIndex(n + 1)} aria-label={`Ampliar imagem ${n + 2}`}>
              <Img name={name} alt={`${project.title}, imagem ${n + 2}`} sizes="(max-width: 800px) 100vw, 50vw" />
            </button>
          </Reveal>
        ))}
      </div>
      <Lightbox images={images} index={index} onChange={setIndex} title={project.title} />

      <div className="project__cta block block--sand">
        <h2 className="title title--sm">Gostou deste caminho?</h2>
        {cta}
      </div>

      <h2 className="sr-only">Outros projetos</h2>
      <div className="pgrid">
        {next.map((p) => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </article>
  )
}
