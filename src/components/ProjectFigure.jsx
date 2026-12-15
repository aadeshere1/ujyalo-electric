import { Link } from 'react-router-dom'
import { services } from '../data/content.js'
import { asset } from '../base.js'

export const serviceName = (slug) => services.find((s) => s.slug === slug)?.name ?? ''

export const projectMeta = (p) => [p.location, p.year].filter(Boolean).join(', ') || p.client

export default function ProjectFigure({ p, big = false, eager = false }) {
  const cover = p.images[0]
  return (
    <figure className={`pfig ${big ? 'pfig--big' : ''}`}>
      <Link to={`/projects/${p.slug}`} className="pfig__img">
        <img
          src={asset(cover.src)}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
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
          {projectMeta(p)}
        </span>
      </figcaption>
    </figure>
  )
}
