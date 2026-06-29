import Seo from '../components/Seo.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import StatsSection from '../components/StatsSection.jsx'
import CtaBand from '../components/CtaBand.jsx'
import Breadcrumb from '../components/Breadcrumb.jsx'
import Icon from '../components/Icon.jsx'
import { useI18n } from '../i18n/index.jsx'
import { breadcrumbSchema, organizationSchema } from '../utils/schema.js'

export default function About() {
  const { t, tArr, lang } = useI18n()

  return (
    <>
      <Seo
        slug="about"
        title={t('seo.about.title')}
        description={t('seo.about.description')}
        jsonLd={[organizationSchema(), breadcrumbSchema([{ name: t('nav.about'), slug: 'about' }], lang, t('common.breadcrumbHome'))]}
      />

      <section className="page-hero bg-grid">
        <div className="container page-hero__inner">
          <Breadcrumb items={[{ label: t('nav.about') }]} />
          <span className="eyebrow">{t('about.hero.eyebrow')}</span>
          <h1>{t('about.hero.title')}</h1>
          <p>{t('about.hero.subtitle')}</p>
        </div>
      </section>

      <section className="section section--tight section--alt">
        <div className="container"><StatsSection /></div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div className="prose">
              <SectionTitle eyebrow={t('home.intro.eyebrow')} title={t('about.story.title')} />
              <p>{t('about.story.text')}</p>
            </div>
            <div className="grid" style={{ gap: 16 }}>
              <div className="card">
                <span className="card__icon"><Icon name="trending" size={20} /></span>
                <h3 style={{ fontSize: '1.1rem' }}>{t('about.mission.title')}</h3>
                <p className="mb-0">{t('about.mission.text')}</p>
              </div>
              <div className="card">
                <span className="card__icon"><Icon name="globe" size={20} /></span>
                <h3 style={{ fontSize: '1.1rem' }}>{t('about.vision.title')}</h3>
                <p className="mb-0">{t('about.vision.text')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionTitle eyebrow={t('home.who.eyebrow')} title={t('about.values.title')} center />
          <div className="grid grid--3">
            {tArr('about.values.items').map((v, i) => (
              <div className="card" key={i}>
                <span className="card__icon"><Icon name="check" size={20} /></span>
                <h3 style={{ fontSize: '1.05rem' }}>{v.title}</h3>
                <p className="mb-0">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid--2">
            <div className="card" style={{ padding: 34 }}>
              <SectionTitle title={t('about.different.title')} />
              <p className="muted mb-0">{t('about.different.text')}</p>
            </div>
            <div className="card" style={{ padding: 34 }}>
              <SectionTitle title={t('about.ecosystem.title')} />
              <p className="muted mb-0">{t('about.ecosystem.text')}</p>
            </div>
          </div>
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
