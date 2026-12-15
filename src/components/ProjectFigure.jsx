import { Link } from 'react-router-dom'
import { services } from '../data/content.js'
import { asset } from '../base.js'

export const serviceName = (slug) => services.find((s) => s.slug === slug)?.name ?? ''

export default function ProjectFigure({ p, big = false, eager = false }) {
  return (
    <figure className={`pfig ${big ? 'pfig--big' : ''}`}>
      <Link to={`/projects/${p.slug}`} className="pfig__img">
        <img
          src={asset(p.image)}
          alt={p.alt}
          width="1200"
          height="800"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          {...(eager ? { fetchpriority: 'high' } : {})}
        />
      </Link>
      <figcaption>
        <Link to={`/projects/${p.slug}`} className="pfig__title">
          {p.title}
        </Link>
        <span className="pfig__meta">
          {p.location}, {p.year}
        </span>
      </figcaption>
    </figure>
  )
}
