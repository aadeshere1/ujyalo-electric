// ─────────────────────────────────────────────────────────────
//  Edit this one file to make the site yours.
//  Everything below is sample content — replace it with real details.
//  Name, phone, address and areas feed the page titles, Google
//  structured data (JSON-LD) and the sitemap, so keep them accurate.
// ─────────────────────────────────────────────────────────────

const site = {
  name: 'Ujyalo Electric',
  legalName: 'Ujyalo Electric Pvt. Ltd.',
  // Your live address, no trailing slash. Used for canonical URLs + sitemap.
  // Currently GitHub Pages (served via your blog domain); change when the business gets its own domain.
  url: 'https://blog.aadeshshrestha.com.np/ujyalo-electric',
  tagline: 'Licensed electricians for homes, shops and festival lighting in Kathmandu Valley',
  phone: '+977 984-316-5854', // shown on the site
  phoneHref: '+9779843165854', // digits only, used in tel: links
  whatsapp: '9779843165854', // country code + number, no + or spaces
  email: 'hello@ujyaloelectric.com.np',
  address: {
    street: 'Jhamsikhel Road',
    locality: 'Lalitpur',
    region: 'Bagmati',
    postalCode: '44600',
    country: 'NP',
  },
  geo: { lat: 27.6795, lng: 85.3075 },
  areasServed: ['Lalitpur', 'Kathmandu', 'Bhaktapur', 'Kirtipur', 'Budhanilkantha'],
  hours: [
    { days: 'Sunday – Friday', open: '08:00', close: '19:00', schema: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr'] },
    { days: 'Saturday', open: '10:00', close: '16:00', schema: ['Sa'] },
  ],
  emergency: 'Emergency call-outs, 24 hours',
  licence: 'Electrical contractor licence no. 0000/000', // replace with yours
  founded: 2010,
  headElectrician: { name: 'Monu Kumar Patel', title: 'Head electrician' },
  // Businesses you've worked for. Shown on the home and projects pages.
  clients: [
    'Crystal Banquet, Man Bhawan',
    'J Lon Beauty Parlour',
    'Athelene Gym',
    'Beerville Garden Restaurant',
    'Chulo Solutions',
    'Tushita Restaurant',
    'Bento Lounge & Bar',
  ],
  social: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
  },
  // Optional: paste a Formspree / Getform / your own endpoint here and the
  // contact form will POST to it. Leave empty and the form opens WhatsApp instead.
  formEndpoint: '',
}

export default site
