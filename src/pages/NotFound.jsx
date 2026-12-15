import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="pagehead pagehead--404">
      <p className="neon neon--small" aria-hidden="true">
        404
      </p>
      <h1 className="pagehead__h">This page has no power</h1>
      <p className="pagehead__lede">The link may be old or mistyped. Try one of these instead.</p>
      <p className="hero__actions">
        <Link className="btn btn--lit" to="/">
          Go to the home page
        </Link>
        <Link className="btn btn--line" to="/contact">
          Contact us
        </Link>
      </p>
    </section>
  )
}
