import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { preloadRouteForPath } from './lib/routePreload.js'
import './index.css'

async function mountApp() {
  const rootEl = document.getElementById('root')
  if (!rootEl) return

  await preloadRouteForPath(window.location.pathname)

  const tree = (
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  )

  if (rootEl.firstElementChild !== null) {
    hydrateRoot(rootEl, tree)
  } else {
    createRoot(rootEl).render(tree)
  }
}

mountApp()
