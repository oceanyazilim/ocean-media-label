import { useParams, Navigate } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import CtaBand from '../components/CtaBand.jsx'
import Breadcrumb from '../components/Breadcrumb.jsx'
import LocalLink from '../components/LocalLink.jsx'
import Icon from '../components/Icon.jsx'
import { useI18n } from '../i18n/index.jsx'
import { services, serviceBySlug } from '../data/services.js'
import { breadcrumbSchema } from '../utils/schema.js'
import { buildPath } from '../i18n/paths.js'

export default function ServiceDetail() {
  const { serviceSlug } = useParams()
  const { t, lang } = useI18n()
  const service = serviceBySlug(serviceSlug)

  if (!service) return <Navigate to={buildPath('services', lang)} replace />

  const related = (service.related || []).map(serviceBySlug).filter(Boolean)
  const L = (k) => t(`servicesPage.labels.${k}`)

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    serviceType: service.name,
    description: service.intro,
    provider: { '@type': 'Organization', name: 'Ocean Media' },
    areaServed: 'Worldwide',
  }

  return (
    <>
      <Seo
        slug={`services/${service.slug}`}
        title={`${service.name} — Ocean Media`}
        description={service.short}
        jsonLd={[
          serviceSchema,
          breadcrumbSchema(
            [{ name: t('nav.services'), slug: 'services' }, { name: service.name, slug: `services/${service.slug}` }],
            lang,
            t('common.breadcrumbHome')
          ),
        ]}
      />

      <section className="page-hero bg-grid">
        <div className="container page-hero__inner">
          <Breadcrumb items={[{ label: t('nav.services'), to: 'services' }, { label: service.name }]} />
          <span className="eyebrow"><Icon name={service.icon} size={15} /> {service.tagline}</span>
          <h1>{service.name}</h1>
          <p>{service.intro}</p>
          <div className="cta-row" style={{ marginTop: 28 }}>
            <LocalLink to="apply" className="btn btn--primary">{t('cta.applyDistribution')} <Icon name="arrow" size={18} /></LocalLink>
            <LocalLink to="contact" className="btn btn--ghost">{t('cta.contactTeam')}</LocalLink>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split" style={{ alignItems: 'start' }}>
            <div>
              <SectionTitle title={L('included')} />
              <ul className="feature-list">
                {service.included.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="card" style={{ padding: 30 }}>
              <h3 style={{ fontSize: '1.15rem' }}>{L('benefits')}</h3>
              <ul className="feature-list" style={{ marginTop: 16 }}>
                {service.benefits.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              <LocalLink to="apply" className="btn btn--primary btn--block" style={{ marginTop: 24 }}>{L('cta')}</LocalLink>
              <p className="muted center" style={{ fontSize: '0.85rem', marginTop: 12, marginBottom: 0 }}>{L('ctaText')}</p>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <SectionTitle eyebrow={t('home.what.eyebrow')} title={L('related')} />
            <div className="grid grid--3">
              {related.map((s) => (
                <LocalLink key={s.slug} to={`services/${s.slug}`} className="card">
                  <span className="card__icon"><Icon name={s.icon} size={20} /></span>
                  <h3 style={{ fontSize: '1.05rem' }}>{s.name}</h3>
                  <p className="mb-0">{s.short}</p>
                </LocalLink>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        title={t('home.finalCta.title')}
        primary={t('home.finalCta.primary')}
        secondary={t('home.finalCta.secondary')}
      />
    </>
  )
}
