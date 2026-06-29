import Seo from '../components/Seo.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import CtaBand from '../components/CtaBand.jsx'
import Breadcrumb from '../components/Breadcrumb.jsx'
import Icon from '../components/Icon.jsx'
import { useI18n } from '../i18n/index.jsx'
import { breadcrumbSchema } from '../utils/schema.js'

const ICONS = ['play', 'youtube', 'grid', 'rocket', 'link', 'shield']

export default function Partners() {
  const { t, tArr, lang } = useI18n()
  const sections = tArr('partnersPage.sections')

  return (
    <>
      <Seo
        slug="partners"
        title={t('seo.partners.title')}
        description={t('seo.partners.description')}
        jsonLd={breadcrumbSchema([{ name: t('nav.partners'), slug: 'partners' }], lang, t('common.breadcrumbHome'))}
      />

      <section className="page-hero bg-grid">
        <div className="container page-hero__inner">
          <Breadcrumb items={[{ label: t('nav.partners') }]} />
          <span className="eyebrow">{t('partnersPage.hero.eyebrow')}</span>
          <h1>{t('partnersPage.hero.title')}</h1>
          <p>{t('partnersPage.hero.subtitle')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid--3">
            {sections.map((s, i) => (
              <div className="card" key={i}>
                <span className="card__icon"><Icon name={ICONS[i % ICONS.length]} size={20} /></span>
                <h3 style={{ fontSize: '1.1rem' }}>{s.title}</h3>
                <p className="mb-0">{s.text}</p>
              </div>
            ))}
          </div>
          <p className="note" style={{ marginTop: 30 }}>{t('partnersPage.disclaimer')}</p>
        </div>
      </section>

      <CtaBand
        title={t('home.finalCta.title')}
        text={t('home.finalCta.text')}
        primary={t('home.finalCta.primary')}
        secondary={t('home.finalCta.secondary')}
      />
    </>
  )
}
