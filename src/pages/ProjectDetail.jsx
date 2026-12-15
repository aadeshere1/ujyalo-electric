import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/content.js'
import { asset } from '../base.js'
import { serviceName } from '../components/ProjectFigure.jsx'
import NotFound from './NotFound.jsx'
import { CtaBand } from './Home.jsx'

function Shot({ img, first }) {
  const tall = img.height > img.width
  return (
    <figure className={`shot ${tall ? 'shot--tall' : ''}`}>
      <img
        src={asset(img.src)}
        alt={img.alt}
        width={img.width}
        height={img.height}
        loading={first ? 'eager' : 'lazy'}
        decoding="async"
        {...(first ? { fetchpriority: 'high' } : {})}
      />
      {img.caption && <figcaption>{img.caption}</figcaption>}
    </figure>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const i = projects.findIndex((p) => p.slug === slug)
  if (i < 0) return <NotFound />
  const p = projects[i]
  const next = projects[(i + 1) % projects.length]
  const meta = [
    ['Client', p.client],
    p.location && ['Where', p.location],
    p.year && ['When', p.year],
  ].filter(Boolean)

  return (
    <>
      <article className="proj">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link to="/">Home</Link> / <Link to="/projects">Projects</Link> / <span aria-current="page">{p.title}</span>
        </nav>
        <h1 className="pagehead__h">{p.title}</h1>
        <dl className="proj__meta">
          {meta.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
          <div>
            <dt>Service</dt>
            <dd>
              <Link to={`/services#${p.service}`}>{serviceName(p.service)}</Link>
            </dd>
          </div>
        </dl>

        <div className="proj__lead">
          <Shot img={p.images[0]} first />
          <div className="proj__body">
            <p className="proj__summary">{p.summary}</p>
            <h2 className="h3">What we did</h2>
            <ul className="ticks">
              {p.work.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
        </div>

        {p.images.length > 1 && (
          <section aria-labelledby="photos-h" className="proj__more">
            <h2 id="photos-h" className="h3">More photos</h2>
            <div className="shots">
              {p.images.slice(1).map((img) => (
                <Shot key={img.src} img={img} />
              ))}
            </div>
          </section>
        )}

        {p.videos?.length > 0 && (
          <section aria-labelledby="video-h" className="proj__more">
            <h2 id="video-h" className="h3">Video</h2>
            <div className="shots">
              {p.videos.map((v) => (
                <figure key={v.src} className="shot">
                  <video
                    src={asset(v.src)}
                    poster={asset(v.poster)}
                    width={v.width}
                    height={v.height}
                    controls
                    muted
                    playsInline
                    preload="none"
                  />
                  {v.caption && <figcaption>{v.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        )}

        {p.design?.length > 0 && (
          <section aria-labelledby="design-h" className="proj__more">
            <h2 id="design-h" className="h3">The design we wired to</h2>
            <p className="muted">These are the interior designer’s renders. We planned every light circuit from them before the walls were built.</p>
            <div className="shots">
              {p.design.map((img) => (
                <Shot key={img.src} img={img} />
              ))}
            </div>
          </section>
        )}

        <p className="proj__next">
          Next project: <Link to={`/projects/${next.slug}`}>{next.title}</Link>
        </p>
      </article>
      <CtaBand />
    </>
  )
}
