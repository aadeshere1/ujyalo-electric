import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App.jsx'
import { BASE, basename } from './base.js'
export { routes, headHtml } from './seo.js'
export { projects } from './data/content.js'
export { default as site } from './site.config.js'

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={BASE + url.replace(/^\//, '')} basename={basename}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
