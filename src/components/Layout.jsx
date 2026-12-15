import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import site from '../site.config.js'
import { services } from '../data/content.js'
import { getMeta } from '../seo.js'

function useHeadSync() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const m = getMeta(pathname)
    document.title = m.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', m.description)
    const canon = document.querySelector('link[rel="canonical"]')
    if (canon && m.canonical) canon.setAttribute('href', site.url + (m.canonical === '/' ? '/' : m.canonical + '/'))
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
}

export function Mark({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 3a9 9 0 0 0-5 16.5V23h10v-3.5A9 9 0 0 0 16 3Z" fill="#ffb54a" />
      <path d="M12 25h8M13 28h6" stroke="#f6e7d4" strokeWidth="2" strokeLinecap="round" />
      <path d="M17.5 7 13 14h4l-2.5 6" stroke="#2a1a20" strokeWidth="2" fill="none" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

export function CallButton({ className = 'btn btn--lit' }) {
  return (
    <a className={className} href={`tel:${site.phoneHref}`}>
      Call {site.phone}
    </a>
  )
}

export function WhatsAppButton({ className = 'btn btn--line', text }) {
  const q = text ? `?text=${encodeURIComponent(text)}` : ''
  return (
    <a className={className} href={`https://wa.me/${site.whatsapp}${q}`} rel="noopener">
      Message on WhatsApp
    </a>
  )
}

export default function Layout({ children }) {
  useHeadSync()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={`top ${scrolled ? 'top--solid' : ''}`}>
        <div className="top__in">
          <Link to="/" className="brand" aria-label={`${site.name} home`}>
            <Mark />
            <span>{site.name}</span>
          </Link>
          <nav aria-label="Main" className="nav">
            <NavLink to="/services">Services</NavLink>
            <NavLink to="/projects">Our work</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
          <a className="top__call" href={`tel:${site.phoneHref}`}>
            <span className="top__call-label">24h line</span> {site.phone}
          </a>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className="foot">
        <div className="foot__grid">
          <div className="foot__nap" itemScope itemType="https://schema.org/Electrician">
            <p className="brand brand--foot">
              <Mark size={24} /> <span itemProp="name">{site.name}</span>
            </p>
            <address itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
              <span itemProp="streetAddress">{site.address.street}</span>,{' '}
              <span itemProp="addressLocality">{site.address.locality}</span> <span itemProp="postalCode">{site.address.postalCode}</span>, Nepal
            </address>
            <p>
              <a href={`tel:${site.phoneHref}`} itemProp="telephone">{site.phone}</a>
              <br />
              <a href={`mailto:${site.email}`} itemProp="email">{site.email}</a>
            </p>
            <p className="foot__small">
              {site.headElectrician.title}: {site.headElectrician.name}
              <br />
              {site.licence}
            </p>
          </div>
          <div>
            <h2 className="foot__h">Services</h2>
            <ul className="foot__list">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services#${s.slug}`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="foot__h">Areas we cover</h2>
            <ul className="foot__list">
              {site.areasServed.map((a) => (
                <li key={a}>Electrician in {a}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="foot__h">Hours</h2>
            <ul className="foot__list">
              {site.hours.map((h) => (
                <li key={h.days}>
                  {h.days}: {h.open}–{h.close}
                </li>
              ))}
              <li>{site.emergency}</li>
            </ul>
          </div>
        </div>
        <p className="foot__base">
          © {new Date().getFullYear()} {site.legalName}
        </p>
      </footer>
    </>
  )
}
