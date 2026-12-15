import { StrictMode } from 'react'
import { hydrateRoot, createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { basename } from './base.js'
import '@fontsource/big-shoulders-display/latin-700'
import '@fontsource/big-shoulders-display/latin-800'
import '@fontsource/figtree/latin-400'
import '@fontsource/figtree/latin-700'
import './styles.css'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>
)
// Pages are prerendered at build time, so hydrate. In `npm run dev` the root is empty, so render.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
