import site from '../site.config.js'

// Head electrician + the businesses that trust the team.
export default function Clients({ withLead = true }) {
  const years = new Date().getFullYear() - site.founded
  return (
    <section className="clients" aria-labelledby="clients-h">
      {withLead && (
        <div className="clients__lead">
          <h2 id="clients-h" className="h2">Led by {site.headElectrician.name}</h2>
          <p className="muted">
            Every job is planned and checked by our {site.headElectrician.title.toLowerCase()}, who has been wiring homes and businesses
            across Kathmandu Valley since {site.founded}. That’s {years}+ years of Tihar seasons, new builds and late-night call-outs.
          </p>
          <p>
            Call Mr. Patel directly: <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
          </p>
        </div>
      )}
      <div className="clients__list">
        <h2 id={withLead ? undefined : 'clients-h'} className={withLead ? 'h3' : 'h2'}>
          Businesses that call us
        </h2>
        <ul>
          {site.clients.map((c) => (
            <li key={c}>{c}</li>
          ))}
          <li className="clients__more">and many homes and shops across the valley</li>
        </ul>
      </div>
    </section>
  )
}
