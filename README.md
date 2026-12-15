# Ujyalo Electric — website

React (Vite) site for an electrician. Every page is **pre-rendered to static HTML at build time**, so Google sees full content, titles, descriptions and structured data without running JavaScript. React then takes over in the browser.

## Make it yours

1. **`src/site.config.js`** — business name, domain, phone, WhatsApp, email, address, map coordinates, hours, areas served, licence number. This drives page titles, the footer, the contact page, JSON-LD and the sitemap.
2. **`src/data/content.js`** — services, past projects, the "how a job runs" steps and FAQs.
3. **`public/images/`** — the project images are illustrated placeholders. Replace them with real job photos (1200×800, `.webp` or `.jpg`) and keep descriptive file names and `alt` text. Also replace `og-image.jpg` (1200×630), the preview shown when the link is shared on Facebook/WhatsApp.

Adding a project = add an entry to `projects` in `content.js` + its photo. It gets its own page, sitemap entry and breadcrumbs automatically.

## Run

```bash
npm install
npm run dev      # local development
npm run build    # outputs the finished site to dist/
npm run preview  # serves dist/ (use trailing slashes, e.g. /contact/)
```

## Contact form

By default "Send request" opens WhatsApp with the form filled in, so it works with no server. To receive submissions by email instead, create a free form at Formspree (or similar) and paste the endpoint URL into `formEndpoint` in `site.config.js`.

## Deploy

**GitHub Pages (set up):** every push to `main` runs `.github/workflows/pages.yml`, which builds with `npm run build:pages` and publishes to https://blog.aadeshshrestha.com.np/ujyalo-electric/ (GitHub Pages under your custom domain). If you rename the repo, change `/ujyalo-electric/` in the `build:pages` script and `url` in `site.config.js`.

**Own domain later:** set `url` in `site.config.js` to the domain, add the domain under the repo's Settings > Pages, and change `build:pages` to use `BASE_PATH=/`.

**Other static hosts:** run `npm run build` and upload `dist/`.

Upload the `dist/` folder to any static host: Netlify, Vercel, Cloudflare Pages, or your own server.

nginx example:

```nginx
location / {
  try_files $uri $uri/index.html $uri.html =404;
}
error_page 404 /404.html;
```

## SEO checklist (already built in)

- Pre-rendered HTML for every route, unique `<title>` and meta description per page
- Canonical URLs, Open Graph and Twitter cards
- `Electrician` (LocalBusiness) schema with address, geo, hours, areas served and service catalogue
- `FAQPage` schema on the home page, `BreadcrumbList` on inner pages, `CreativeWork` per project
- `sitemap.xml` (with image entries) and `robots.txt`, generated on build
- Semantic headings, descriptive alt text, width/height on images, lazy loading below the fold
- Self-hosted fonts (no Google Fonts request), ~64 KB gzipped JS

## After launch (this matters as much as the code)

- Set `url` in `site.config.js` to your real domain before building.
- Create/claim your **Google Business Profile** with exactly the same name, address and phone as the site.
- Submit `https://yourdomain/sitemap.xml` in **Google Search Console**.
- Ask happy customers for Google reviews, and add real project photos regularly.
