import Seo from '../components/Seo.jsx'
import LocalLink from '../components/LocalLink.jsx'
import Icon from '../components/Icon.jsx'
import { useI18n } from '../i18n/index.jsx'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <>
      <Seo slug="404" title={`${t('notFound.code')} — ${t('common.notFoundShort')} | Ocean Media`} description={t('notFound.text')} noindex />
      <section className="hero bg-grid" style={{ minHeight: '70vh', display: 'grid', placeItems: 'center', textAlign: 'center' }}>
        <div className="container hero__inner" style={{ margin: '0 auto' }}>
          <div className="gradient-text" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(5rem, 18vw, 11rem)', lineHeight: 1 }}>
            {t('notFound.code')}
          </div>
          <h1 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.6rem)' }}>{t('notFound.title')}</h1>
          <p className="hero__sub" style={{ marginInline: 'auto' }}>{t('notFound.text')}</p>
          <div className="cta-row" style={{ justifyContent: 'center' }}>
            <LocalLink to="" className="btn btn--primary">{t('notFound.cta')} <Icon name="arrow" size={18} /></LocalLink>
          </div>
        </div>
      </section>
    </>
  )
}
