// Base path the site is served from: '/' on your own domain,
// '/<repo-name>/' on GitHub Pages. Set via BASE_PATH when building.
export const BASE = import.meta.env.BASE_URL // always ends with '/'
export const basename = BASE.replace(/\/$/, '') || '/'
export const asset = (p) => BASE + p.replace(/^\//, '')
