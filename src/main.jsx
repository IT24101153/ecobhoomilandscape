import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import Home from './Home.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <Home lang={/^\/si(\/|\.html)?$/.test(window.location.pathname) ? 'si' : 'en'} />
  </StrictMode>
)

// The build puts the page's HTML in #root, the dev server leaves it empty.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
