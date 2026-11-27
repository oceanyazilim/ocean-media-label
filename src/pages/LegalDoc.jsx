import { useParams, Navigate } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import Breadcrumb from '../components/Breadcrumb.jsx'
import LocalLink from '../components/LocalLink.jsx'
import Icon from '../components/Icon.jsx'
import { useI18n } from '../i18n/index.jsx'
import { legalBySlug } from '../data/legal.js'
import { breadcrumbSchema } from '../utils/schema.js'
import { buildPath } from '../i18n/paths.js'

export default function LegalDoc() {
  const { docSlug } = useParams()
  const { t, lang } = useI18n()
  const doc = legalBySlug(docSlug)

  if (!doc) return <Navigate to={buildPath('legal', lang)} replace />

  return (
    <>
      <Seo
        slug={`legal/${doc.slug}`}
        title={`${doc.title} — Ocean Media`}
        description={doc.summary}
        noindex={doc.slug === 'infringement-claims'}
        jsonLd={breadcrumbSchema(
          [{ name: t('legalPage.hero.eyebrow'), slug: 'legal' }, { name: doc.title, slug: `legal/${doc.slug}` }],
          lang,
          t('common.breadcrumbHome')
        )}
      />

      <section className="page-hero bg-grid">
        <div className="container page-hero__inner">
          <Breadcrumb items={[{ label: t('legalPage.hero.eyebrow'), to: 'legal' }, { label: doc.title }]} />
          <span className="eyebrow">{t('legalPage.hero.eyebrow')}</span>
          <h1>{doc.title}</h1>
          <p>{doc.summary}</p>
          <p className="muted" style={{ fontSize: '0.85rem' }}>{t('legalPage.lastUpdated')}: {doc.updated}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split split--toc">
            <nav className="toc" aria-label={t('legalPage.tableOfContents')}>
              <h4 style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--muted-2)' }}>{t('legalPage.tableOfContents')}</h4>
              {doc.sections.map((s) => (
                <a key={s.id} href={`#${s.id}`}>{s.heading}</a>
              ))}
            </nav>

            <div className="prose">
              <p className="note">{t('legalPage.placeholderNote')}</p>
              {doc.sections.map((s) => (
                <div key={s.id} id={s.id} style={{ scrollMarginTop: 'calc(var(--header-h) + 16px)' }}>
                  <h3>{s.heading}</h3>
                  {s.body.map((p, i) => <p key={i}>{p}</p>)}
                </div>
              ))}

              {doc.isClaimForm && (
                <div className="card" style={{ marginTop: 26 }}>
                  <h3 style={{ marginTop: 0 }}>{doc.title}</h3>
                  <div className="form-grid">
                    {doc.claimFields.map((field, i) => (
                      <div className={`field${field.toLowerCase().includes('description') ? ' field--full' : ''}`} key={i}>
                        <label htmlFor={`claim-${i}`}>{field}</label>
                        {field.toLowerCase().includes('description') ? (
                          <textarea className="textarea" id={`claim-${i}`} name={`claim-${i}`} />
                        ) : (
                          <input className="input" id={`claim-${i}`} name={`claim-${i}`} />
                        )}
                      </div>
                    ))}
                  </div>
                  <p className="muted" style={{ fontSize: '0.84rem', marginTop: 14 }}>
                    {doc.sections[1]?.body?.[0]}
                  </p>
                  <LocalLink to="contact" className="btn btn--ghost btn--small">{t('cta.contactTeam')}</LocalLink>
                </div>
              )}

              <hr className="divider" style={{ margin: '32px 0' }} />
              <LocalLink to="legal" className="link-arrow"><Icon name="arrow" size={16} style={{ transform: 'rotate(180deg)' }} /> {t('legalPage.backToLegal')}</LocalLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
