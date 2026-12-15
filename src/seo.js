import site from './site.config.js'
import { services, projects, faqs } from './data/content.js'

const areas = site.areasServed.join(', ')

export const business = () => ({
  '@context': 'https://schema.org',
  '@type': 'Electrician',
  '@id': `${site.url}/#business`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/favicon.svg`,
  image: `${site.url}/images/og-image.jpg`,
  description: site.tagline,
  telephone: site.phoneHref,
  email: site.email,
  foundingDate: String(site.founded),
  priceRange: 'NPR',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  areaServed: site.areasServed.map((name) => ({ '@type': 'City', name })),
  openingHoursSpecification: site.hours.map((h) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: h.schema.map((d) => `https://schema.org/${dayName[d]}`),
    opens: h.open,
    closes: h.close,
  })),
  sameAs: Object.values(site.social),
  employee: {
    '@type': 'Person',
    name: site.headElectrician.name,
    jobTitle: site.headElectrician.title,
    telephone: site.phoneHref,
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Electrical services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.name, description: s.short },
    })),
  },
})

const dayName = { Su: 'Sunday', Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday' }

const crumbs = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: site.url + path,
  })),
})

const faqLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

/** Every indexable URL. Used by the prerenderer and the sitemap. */
export const routes = ['/', '/services', '/projects', ...projects.map((p) => `/projects/${p.slug}`), '/contact']

/** Head data for a path. Pure function: runs at build time and in the browser. */
export function getMeta(path) {
  const p = path.replace(/\/+$/, '') || '/'
  const base = { image: '/images/og-image.jpg', type: 'website', jsonLd: [] }

  if (p === '/') {
    return {
      ...base,
      title: `Electrician in Lalitpur & Kathmandu | ${site.name}`,
      description: `Licensed electricians for new house wiring (single and three phase), maintenance, CCTV, automatic water motors, light fitting, telephone lines and Tihar lights across ${areas}. Free site visit.`,
      jsonLd: [business(), faqLd()],
      canonical: '/',
    }
  }
  if (p === '/services') {
    return {
      ...base,
      title: `Electrical services: house wiring, CCTV, motors & Tihar lights | ${site.name}`,
      description: `New house wiring for single and three phase, electrical maintenance, CCTV installation, automatic water motor fitting, light fitting, telephone lines and Tihar decoration lights in ${areas}.`,
      jsonLd: [crumbs([['Home', '/'], ['Services', '/services']])],
      canonical: '/services',
    }
  }
  if (p === '/projects') {
    return {
      ...base,
      title: `Our work: lighting and wiring projects in Kathmandu Valley | ${site.name}`,
      description: 'Photos and videos of our work: wedding and Tihar house lights, Crystal Banquet, J Lon Beauty Parlour, Athelene Gym, Beerville Garden Restaurant, Tushita Restaurant and Bento Lounge & Bar.',
      jsonLd: [crumbs([['Home', '/'], ['Projects', '/projects']])],
      canonical: '/projects',
    }
  }
  if (p.startsWith('/projects/')) {
    const proj = projects.find((x) => `/projects/${x.slug}` === p)
    if (proj) {
      return {
        ...base,
        type: 'article',
        image: proj.images[0].src,
        title: `${proj.title} | ${site.name}`,
        description: `${proj.summary}${proj.location ? ` ${proj.location}.` : ''} Electrical work by ${site.name}.`,
        canonical: p,
        jsonLd: [
          crumbs([['Home', '/'], ['Projects', '/projects'], [proj.title, p]]),
          {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: proj.title,
            about: proj.summary,
            image: proj.images.map((im) => site.url + im.src),
            ...(proj.year && { dateCreated: String(proj.year) }),
            ...(proj.location && { locationCreated: { '@type': 'Place', name: proj.location } }),
            sourceOrganization: { '@type': 'Organization', name: proj.client },
            creator: { '@id': `${site.url}/#business` },
          },
        ],
      }
    }
  }
  if (p === '/contact') {
    return {
      ...base,
      title: `Contact an electrician in Lalitpur | ${site.name}`,
      description: `Call ${site.phone}, message us on WhatsApp or send a request for a free quote. Serving ${areas}.`,
      jsonLd: [business(), crumbs([['Home', '/'], ['Contact', '/contact']])],
      canonical: '/contact',
    }
  }
  return {
    ...base,
    title: `Page not found | ${site.name}`,
    description: 'This page does not exist.',
    noindex: true,
    canonical: null,
  }
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Serialise head tags to an HTML string (build time). */
export function headHtml(path) {
  const m = getMeta(path)
  const url = m.canonical ? site.url + (m.canonical === '/' ? '/' : m.canonical + '/') : null
  const img = site.url + m.image
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}">`,
    m.noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index,follow,max-image-preview:large">',
    url && `<link rel="canonical" href="${url}">`,
    `<meta property="og:site_name" content="${esc(site.name)}">`,
    `<meta property="og:type" content="${m.type}">`,
    `<meta property="og:title" content="${esc(m.title)}">`,
    `<meta property="og:description" content="${esc(m.description)}">`,
    url && `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${img}">`,
    '<meta property="og:locale" content="en_NP">',
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${esc(m.title)}">`,
    `<meta name="twitter:description" content="${esc(m.description)}">`,
    `<meta name="twitter:image" content="${img}">`,
    `<meta name="geo.placename" content="${esc(site.address.locality)}">`,
    `<meta name="geo.position" content="${site.geo.lat};${site.geo.lng}">`,
    ...m.jsonLd.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
  ]
    .filter(Boolean)
    .join('\n    ')
}
