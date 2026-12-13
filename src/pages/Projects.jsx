import { useState } from 'react'
import Heading from '../components/Heading.jsx'
import Reveal from '../components/Reveal.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { PROJECTS } from '../data/projects.js'
import useSeo from '../lib/useSeo.js'

const FILTERS = ['Todos', 'Residencial', 'Comercial', 'Mostra']

export default function Projects() {
  const [filter, setFilter] = useState('Todos')
  useSeo('/projetos')
  const list = PROJECTS.filter((p) => filter === 'Todos' || p.category === filter)

  return (
    <section className="section page">
      <Heading as="h1" title="Todos os projetos" />
      <div className="filters" role="group" aria-label="Filtrar projetos">
        {FILTERS.map((f) => (
          <button key={f} className={`tag ${filter === f ? 'tag--solid' : ''}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <div className="pgrid">
        {list.map((p) => (
          <Reveal key={p.slug} amount="some">
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
