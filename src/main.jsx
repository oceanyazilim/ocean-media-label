import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { MotionConfig } from 'framer-motion'
import App from './App.jsx'
import { loadLocale } from './i18n/index.jsx'
import { DEFAULT_LANG, isSupportedLang } from './config/site.js'

import './styles/global.css'
import './styles/components.css'

function render() {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <HelmetProvider>
        <BrowserRouter>
          {/* Framer Motion follows the OS "reduce motion" setting, like the CSS does. */}
          <MotionConfig reducedMotion="user">
            <App />
          </MotionConfig>
        </BrowserRouter>
      </HelmetProvider>
    </React.StrictMode>
  )
}

// Only English is in the main bundle. Fetch the language in the URL first so
// the page never paints in English and then swaps; if that request fails,
// render anyway (English fallback) rather than leaving a blank page.
const urlLang = window.location.pathname.split('/')[1]
loadLocale(isSupportedLang(urlLang) ? urlLang : DEFAULT_LANG).then(render, render)
