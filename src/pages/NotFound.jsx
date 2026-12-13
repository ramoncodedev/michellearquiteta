import { Link } from 'react-router-dom'
import useSeo from '../lib/useSeo.js'

export default function NotFound() {
  useSeo(null)
  return (
    <section className="section page notfound">
      <h1 className="title title--md">Este cômodo não existe</h1>
      <p className="lead">A página que você procurou saiu da planta.</p>
      <div>
        <Link className="btn btn--dark" to="/">Voltar ao início</Link>
        <Link className="textlink" to="/projetos">Ver os projetos →</Link>
      </div>
    </section>
  )
}
