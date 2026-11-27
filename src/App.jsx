import { Routes, Route, Navigate, useParams, useLocation } from 'react-router-dom'
import { isSupportedLang, DEFAULT_LANG } from './config/site.js'
import { LanguageProvider } from './i18n/index.jsx'
import Layout from './components/Layout.jsx'

import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import ServiceDetail from './pages/ServiceDetail.jsx'
import Artists from './pages/Artists.jsx'
import Releases from './pages/Releases.jsx'
import Partners from './pages/Partners.jsx'
import Apply from './pages/Apply.jsx'
import Faq from './pages/Faq.jsx'
import Contact from './pages/Contact.jsx'
import Legal from './pages/Legal.jsx'
import LegalDoc from './pages/LegalDoc.jsx'
import NotFound from './pages/NotFound.jsx'

// Validates the :lang segment. Unknown languages (or missing lang, e.g.
// "/about") are redirected under the default language, preserving the path.
function LangGate() {
  const { lang } = useParams()
  const location = useLocation()
  if (!isSupportedLang(lang)) {
    return <Navigate to={`/${DEFAULT_LANG}${location.pathname}${location.search}${location.hash}`} replace />
  }
  return (
    <LanguageProvider>
      <Layout />
    </LanguageProvider>
  )
}

export default function App() {
  return (
    <Routes>
      {/* Root → default language */}
      <Route path="/" element={<Navigate to={`/${DEFAULT_LANG}`} replace />} />

      <Route path="/:lang" element={<LangGate />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="services/:serviceSlug" element={<ServiceDetail />} />
        <Route path="artists" element={<Artists />} />
        <Route path="releases" element={<Releases />} />
        <Route path="partners" element={<Partners />} />
        <Route path="apply" element={<Apply />} />
        <Route path="faq" element={<Faq />} />
        <Route path="contact" element={<Contact />} />
        <Route path="legal" element={<Legal />} />
        <Route path="legal/:docSlug" element={<LegalDoc />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
