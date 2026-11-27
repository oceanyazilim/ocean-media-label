import Seo from '../components/Seo.jsx'
import LocalLink from '../components/LocalLink.jsx'
import Icon from '../components/Icon.jsx'
import { useI18n } from '../i18n/index.jsx'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <>
      <Seo slug="404" title={`${t('notFound.code')} — ${t('common.notFoundShort')} | Ocean Media`} description={t('notFound.text')} noindex />
      <section className="page-hero notfound">
        <div className="container page-hero__inner">
          <div className="notfound__code" aria-hidden="true">{t('notFound.code')}</div>
          <h1>{t('notFound.title')}</h1>
          <p>{t('notFound.text')}</p>
          <div className="cta-row">
            <LocalLink to="" className="btn btn--primary">{t('notFound.cta')} <Icon name="arrow" size={18} /></LocalLink>
          </div>
        </div>
      </section>
    </>
  )
}
