import Seo from '../components/Seo.jsx'
import Breadcrumb from '../components/Breadcrumb.jsx'
import LocalLink from '../components/LocalLink.jsx'
import Icon from '../components/Icon.jsx'
import { useI18n } from '../i18n/index.jsx'
import { legalDocs } from '../data/legal.js'
import { breadcrumbSchema } from '../utils/schema.js'

export default function Legal() {
  const { t, lang } = useI18n()
  return (
    <>
      <Seo
        slug="legal"
        title={t('seo.legal.title')}
        description={t('seo.legal.description')}
        jsonLd={breadcrumbSchema([{ name: t('legalPage.hero.eyebrow'), slug: 'legal' }], lang, t('common.breadcrumbHome'))}
      />

      <section className="page-hero bg-grid">
        <div className="container page-hero__inner">
          <Breadcrumb items={[{ label: t('legalPage.hero.eyebrow') }]} />
          <span className="eyebrow">{t('legalPage.hero.eyebrow')}</span>
          <h1>{t('legalPage.hero.title')}</h1>
          <p>{t('legalPage.hero.subtitle')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid--3">
            {legalDocs.map((d) => (
              <LocalLink key={d.slug} to={`legal/${d.slug}`} className="card">
                <span className="card__icon"><Icon name="shield" size={20} /></span>
                <h3 style={{ fontSize: '1.05rem' }}>{d.title}</h3>
                <p>{d.summary}</p>
                <span className="link-arrow">{t('cta.readMore')} <Icon name="arrow" size={15} /></span>
              </LocalLink>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
