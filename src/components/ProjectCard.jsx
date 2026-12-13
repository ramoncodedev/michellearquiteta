import { Link } from 'react-router-dom'
import Img from './Img.jsx'

export default function ProjectCard({ project }) {
  return (
    <article className="pcard">
      <Link to={`/projetos/${project.slug}`}>
        <span className="pcard__media">
          <Img name={project.images[0]} alt="" sizes="(max-width: 800px) 80vw, 50vw" />
        </span>
        <strong>{project.title}</strong>
        <span className="pcard__meta">{project.place} · {project.kind}</span>
      </Link>
    </article>
  )
}
