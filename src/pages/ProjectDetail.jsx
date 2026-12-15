import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/content.js'
import { asset } from '../base.js'
import { serviceName } from '../components/ProjectFigure.jsx'
import NotFound from './NotFound.jsx'
import { CtaBand } from './Home.jsx'

export default function ProjectDetail() {
  const { slug } = useParams()
  const i = projects.findIndex((p) => p.slug === slug)
  if (i < 0) return <NotFound />
  const p = projects[i]
  const next = projects[(i + 1) % projects.length]

  return (
    <>
      <article className="proj">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link to="/">Home</Link> / <Link to="/projects">Projects</Link> / <span aria-current="page">{p.title}</span>
        </nav>
        <h1 className="pagehead__h">{p.title}</h1>
        <dl className="proj__meta">
          <div>
            <dt>Where</dt>
            <dd>{p.location}</dd>
          </div>
          <div>
            <dt>When</dt>
            <dd>{p.year}</dd>
          </div>
          <div>
            <dt>Client</dt>
            <dd>{p.client}</dd>
          </div>
          <div>
            <dt>Service</dt>
            <dd>
              <Link to={`/services#${p.service}`}>{serviceName(p.service)}</Link>
            </dd>
          </div>
        </dl>
        <img className="proj__img" src={asset(p.image)} alt={p.alt} width="1200" height="800" fetchpriority="high" />
        <div className="proj__body">
          <p className="proj__summary">{p.summary}</p>
          <h2 className="h3">What we did</h2>
          <ul className="ticks">
            {p.work.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
          <p className="proj__next">
            Next project: <Link to={`/projects/${next.slug}`}>{next.title}</Link>
          </p>
        </div>
      </article>
      <CtaBand />
    </>
  )
}
