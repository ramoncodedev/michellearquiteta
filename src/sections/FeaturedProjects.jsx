import { Link } from 'react-router-dom'
import Heading from '../components/Heading.jsx'
import Reveal from '../components/Reveal.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { PROJECTS, findProject } from '../data/projects.js'

const FEATURED = ['sementes-de-amanha', 'flats-kauai-beach', 'apartamento-boa-viagem', 'loja-vista-bah', 'casa-area-de-lazer']

export default function FeaturedProjects() {
  return (
    <section id="projetos" className="section">
      <div className="split-head">
        <Heading title="Projetos recentes" />
        <Link className="textlink" to="/projetos">Todos os {PROJECTS.length} projetos →</Link>
      </div>
      {/* no celular vira carrossel de arrastar */}
      <Reveal className="featured" amount="some">
        {FEATURED.map((slug) => (
          <ProjectCard key={slug} project={findProject(slug)} />
        ))}
      </Reveal>
    </section>
  )
}
