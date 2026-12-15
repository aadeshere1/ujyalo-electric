import { useState } from 'react'
import { Link } from 'react-router-dom'
import site from '../site.config.js'
import { services } from '../data/content.js'
import { CallButton, WhatsAppButton } from '../components/Layout.jsx'

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${site.geo.lat},${site.geo.lng}`

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [errors, setErrors] = useState({})

  async function onSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    const errs = {}
    if (!data.name.trim()) errs.name = 'Enter your name so we know who to ask for.'
    if (data.phone.replace(/\D/g, '').length < 7) errs.phone = 'Enter a phone number we can call back, at least 7 digits.'
    setErrors(errs)
    if (Object.keys(errs).length) {
      e.currentTarget.querySelector('#' + Object.keys(errs)[0])?.focus()
      return
    }

    const text =
      `Hello ${site.name}, I'd like a quote.\n` +
      `Name: ${data.name}\nPhone: ${data.phone}\nArea: ${data.area || '-'}\n` +
      `Service: ${data.service}\n\n${data.message || ''}`

    if (!site.formEndpoint) {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
      setStatus('sent')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      e.target.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <header className="pagehead">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link to="/">Home</Link> / <span aria-current="page">Contact</span>
        </nav>
        <h1 className="pagehead__h">Contact an electrician</h1>
        <p className="pagehead__lede">
          For anything urgent, call. For quotes, send the form or a WhatsApp message with a photo, and we’ll call you back within working hours.
        </p>
      </header>

      <div className="contact">
        <form className="form" onSubmit={onSubmit} noValidate>
          <h2 className="h3">Ask for a free quote</h2>
          <div className="form__row">
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} />
            {errors.name && <p id="name-err" className="form__err">{errors.name}</p>}
          </div>
          <div className="form__row">
            <label htmlFor="phone">Phone number</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-err' : undefined} />
            {errors.phone && <p id="phone-err" className="form__err">{errors.phone}</p>}
          </div>
          <div className="form__pair">
            <div className="form__row">
              <label htmlFor="area">Area or tole</label>
              <input id="area" name="area" autoComplete="address-level2" placeholder="e.g. Sanepa" />
            </div>
            <div className="form__row">
              <label htmlFor="service">What do you need?</label>
              <select id="service" name="service" defaultValue={services[0].name}>
                {services.map((s) => (
                  <option key={s.slug}>{s.name}</option>
                ))}
                <option>Something else</option>
              </select>
            </div>
          </div>
          <div className="form__row">
            <label htmlFor="message">Tell us about the job</label>
            <textarea id="message" name="message" rows="5" placeholder="What’s happening, how big the place is, and when you’d like us to come." />
          </div>
          <button className="btn btn--lit" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending request…' : 'Send request'}
          </button>
          <p className="form__status" role="status" aria-live="polite">
            {status === 'sent' &&
              (site.formEndpoint
                ? 'Request sent. We’ll call you back within working hours.'
                : 'Your request is ready in WhatsApp. Press send there to reach us.')}
            {status === 'error' && `The request didn’t go through. Please call ${site.phone} or try WhatsApp.`}
          </p>
        </form>

        <aside className="reach" aria-label="Other ways to reach us">
          <div className="reach__block">
            <h2 className="h3">Call or message</h2>
            <p className="reach__phone">
              <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
            </p>
            <p className="muted">
              Ask for {site.headElectrician.name}, {site.headElectrician.title.toLowerCase()}. {site.emergency}.
            </p>
            <div className="reach__btns">
              <CallButton className="btn btn--lit btn--full" />
              <WhatsAppButton className="btn btn--line btn--full" text={`Hello ${site.name}, I need an electrician.`} />
            </div>
          </div>
          <div className="reach__block">
            <h2 className="h3">Office</h2>
            <address>
              {site.address.street}
              <br />
              {site.address.locality} {site.address.postalCode}, Nepal
            </address>
            <p>
              <a href={mapsUrl} rel="noopener">Open in Google Maps</a>
              <br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
          <div className="reach__block">
            <h2 className="h3">Opening hours</h2>
            <ul className="plain">
              {site.hours.map((h) => (
                <li key={h.days}>
                  {h.days}: {h.open}–{h.close}
                </li>
              ))}
            </ul>
          </div>
          <div className="reach__block">
            <h2 className="h3">Areas we cover</h2>
            <p>{site.areasServed.join(', ')} and nearby.</p>
          </div>
        </aside>
      </div>
    </>
  )
}
