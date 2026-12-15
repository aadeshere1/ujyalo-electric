import { Link } from 'react-router-dom'
import site from '../site.config.js'
import { services, projects } from '../data/content.js'
import { CtaBand } from './Home.jsx'

export default function Services() {
  return (
    <>
      <header className="pagehead">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link to="/">Home</Link> / <span aria-current="page">Services</span>
        </nav>
        <h1 className="pagehead__h">Electrical services in {site.areasServed.slice(0, 2).join(' and ')}</h1>
        <p className="pagehead__lede">
          Everything below is done by Monu Kumar Patel and his own team, with a fixed written quote first. We cover {site.areasServed.join(', ')}.
        </p>
      </header>

      <div className="svc">
        {services.map((s) => {
          const related = projects.filter((p) => p.service === s.slug)
          return (
            <section key={s.slug} id={s.slug} className="svc__item" aria-labelledby={`${s.slug}-h`}>
              <h2 id={`${s.slug}-h`} className="svc__h">{s.name}</h2>
              <div className="svc__body">
                <p className="svc__short">{s.short}</p>
                <p>{s.detail}</p>
                {related.length > 0 && (
                  <p className="svc__rel">
                    Examples:{' '}
                    {related.map((p, i) => (
                      <span key={p.slug}>
                        {i > 0 && ', '}
                        <Link to={`/projects/${p.slug}`}>{p.title.toLowerCase()}</Link>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </section>
          )
        })}
      </div>
      <CtaBand />
    </>
  )
}
