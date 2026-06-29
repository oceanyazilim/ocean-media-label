import Seo from '../components/Seo.jsx'
import ServicesOverview from '../components/Services.jsx'
import CtaBand from '../components/CtaBand.jsx'
import Breadcrumb from '../components/Breadcrumb.jsx'
import { useI18n } from '../i18n/index.jsx'
import { breadcrumbSchema } from '../utils/schema.js'

export default function Services() {
  const { t, lang } = useI18n()
  return (
    <>
      <Seo
        slug="services"
        title={t('seo.services.title')}
        description={t('seo.services.description')}
        jsonLd={breadcrumbSchema([{ name: t('nav.services'), slug: 'services' }], lang, t('common.breadcrumbHome'))}
      />

      <section className="page-hero bg-grid">
        <div className="container page-hero__inner">
          <Breadcrumb items={[{ label: t('nav.services') }]} />
          <span className="eyebrow">{t('servicesPage.hero.eyebrow')}</span>
          <h1>{t('servicesPage.hero.title')}</h1>
          <p>{t('servicesPage.hero.subtitle')}</p>
        </div>
      </section>

      <ServicesOverview />

      <CtaBand
        title={t('home.finalCta.title')}
        text={t('home.finalCta.text')}
        primary={t('home.finalCta.primary')}
        secondary={t('home.finalCta.secondary')}
      />
    </>
  )
}
