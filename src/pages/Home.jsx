import { Link } from 'react-router-dom'
import site from '../site.config.js'
import { services, projects, steps, faqs } from '../data/content.js'
import { asset } from '../base.js'
import Festoon from '../components/Festoon.jsx'
import { CallButton, WhatsAppButton } from '../components/Layout.jsx'
import ProjectFigure from '../components/ProjectFigure.jsx'
import Clients from '../components/Clients.jsx'

export default function Home() {
  // The Tihar house is already the hero photo, so leave it out of this strip.
  const [lead, ...rest] = projects.filter((p) => p.image !== '/images/festival-facade.webp')
  return (
    <>
      <section className="hero">
        <Festoon />
        <div className="hero__in">
          <div className="hero__text">
          <p className="neon" aria-hidden="true">
            ujyalo
          </p>
          <h1 className="hero__h">Electricians for homes, shops and festival lights in Kathmandu Valley</h1>
          <p className="hero__lede">
            New house wiring, CCTV, automatic water motors and Tihar lighting, from a licensed team led by {site.headElectrician.name}, working since {site.founded}.
            Free site visit and a fixed written quote before any work starts.
          </p>
          <div className="hero__actions">
            <CallButton />
            <Link className="btn btn--line" to="/contact">
              Get a free quote
            </Link>
          </div>
          <ul className="facts">
            <li>Licensed electrical contractor</li>
            <li>{site.emergency}</li>
            <li>One-year workmanship guarantee</li>
            <li>Working since {site.founded}</li>
          </ul>
          </div>
          <figure className="hero__photo">
            <img
              src={asset('/images/festival-facade.webp')}
              alt="Three-storey house lit with warm Tihar curtain lights, installed by our team in Bhaktapur"
              width="1200"
              height="800"
              fetchpriority="high"
            />
            <figcaption>Tihar lighting, Bhaktapur</figcaption>
          </figure>
        </div>
      </section>

      <section className="split" aria-labelledby="what-we-do">
        <div className="split__side">
          <h2 id="what-we-do" className="h2">What we do</h2>
          <p className="muted">Complete wiring for new houses, CCTV, water motors and phone lines, plus the lights that make your house the brightest on the street at Tihar.</p>
          <Link className="textlink" to="/services">
            See all services
          </Link>
        </div>
        <ul className="wirelist">
          {services.map((s) => (
            <li key={s.slug}>
              <h3>
                <Link to={`/services#${s.slug}`}>{s.name}</Link>
              </h3>
              <p>{s.short}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="work" aria-labelledby="recent-work">
        <div className="work__head">
          <h2 id="recent-work" className="h2">Recent work</h2>
          <Link className="textlink" to="/projects">
            View all projects
          </Link>
        </div>
        <div className="work__grid">
          <ProjectFigure p={lead} big eager />
          {rest.slice(0, 2).map((p) => (
            <ProjectFigure key={p.slug} p={p} />
          ))}
        </div>
      </section>

      <Clients />

      <section className="process" aria-labelledby="how">
        <h2 id="how" className="h2">How a job runs</h2>
        <ol className="process__line">
          {steps.map((s) => (
            <li key={s.title}>
              <span className="process__bulb" aria-hidden="true" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="faq" aria-labelledby="faq">
        <h2 id="faq" className="h2">Questions people ask us</h2>
        <div className="faq__list">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>
                <h3>{f.q}</h3>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  )
}

export function CtaBand() {
  return (
    <section className="cta" aria-labelledby="cta-h">
      <div className="cta__sign">
        <h2 id="cta-h" className="cta__h">Lights out? Breaker keeps tripping?</h2>
        <p>Call now and we’ll tell you on the phone whether it’s safe to wait or if we should come today.</p>
        <div className="hero__actions">
          <CallButton />
          <WhatsAppButton text={`Hello ${site.name}, I need an electrician.`} />
        </div>
      </div>
    </section>
  )
}
