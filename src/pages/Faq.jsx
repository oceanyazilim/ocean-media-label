import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import CtaBand from '../components/CtaBand.jsx'
import Breadcrumb from '../components/Breadcrumb.jsx'
import { useI18n } from '../i18n/index.jsx'
import { breadcrumbSchema } from '../utils/schema.js'

export default function Faq() {
  const { t, tArr, lang } = useI18n()
  const items = tArr('faq.items')
  // /faq#faq-q-3 (from search) opens that question. Read on first render too,
  // so the page is already in its final layout when Layout scrolls to it.
  const { hash } = useLocation()
  const fromHash = () => {
    const m = /^#faq-q-(\d+)$/.exec(hash)
    return m ? Number(m[1]) : null
  }
  const [open, setOpen] = useState(() => fromHash() ?? 0)
  useEffect(() => {
    const i = fromHash()
    if (i != null) setOpen(i)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash])

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  }

  return (
    <>
      <Seo
        slug="faq"
        title={t('seo.faq.title')}
        description={t('seo.faq.description')}
        jsonLd={[faqSchema, breadcrumbSchema([{ name: t('nav.faq'), slug: 'faq' }], lang, t('common.breadcrumbHome'))]}
      />

      <section className="page-hero bg-grid">
        <div className="container page-hero__inner">
          <Breadcrumb items={[{ label: t('nav.faq') }]} />
          <span className="eyebrow">{t('faq.hero.eyebrow')}</span>
          <h1>{t('faq.hero.title')}</h1>
          <p>{t('faq.hero.subtitle')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="accordion">
            {items.map((it, i) => {
              const isOpen = open === i
              return (
                <div className={`acc-item${isOpen ? ' is-open' : ''}`} key={i}>
                  <h2 className="acc-title">
                    <button
                      className="acc-head"
                      id={`faq-q-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                    >
                      {it.q}
                      <span className="acc-head__icon" aria-hidden="true">+</span>
                    </button>
                  </h2>
                  <div className="acc-body" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                    <div className="acc-body__inner">{it.a}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBand
        title={t('home.finalCta.title')}
        primary={t('cta.submitMusic')}
        secondary={t('cta.contactTeam')}
      />
    </>
  )
}
