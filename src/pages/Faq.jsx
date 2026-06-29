import { useState } from 'react'
import Seo from '../components/Seo.jsx'
import CtaBand from '../components/CtaBand.jsx'
import Breadcrumb from '../components/Breadcrumb.jsx'
import { useI18n } from '../i18n/index.jsx'
import { breadcrumbSchema } from '../utils/schema.js'

export default function Faq() {
  const { t, tArr, lang } = useI18n()
  const items = tArr('faq.items')
  const [open, setOpen] = useState(0)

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
                  <button className="acc-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                    {it.q}
                    <span className="acc-head__icon">+</span>
                  </button>
                  <div className="acc-body" style={{ maxHeight: isOpen ? 400 : 0 }}>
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
