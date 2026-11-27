import { useState, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import ReleaseCard from '../components/ReleaseCard.jsx'
import CtaBand from '../components/CtaBand.jsx'
import Breadcrumb from '../components/Breadcrumb.jsx'
import { useI18n } from '../i18n/index.jsx'
import { releases, releaseGenres, releaseYears, releaseTypes } from '../data/releases.js'
import { breadcrumbSchema, musicReleaseSchema } from '../utils/schema.js'

export default function Releases() {
  const { t, lang } = useI18n()
  const [genre, setGenre] = useState('all')
  const [year, setYear] = useState('all')
  const [type, setType] = useState('all')
  // /releases#slug (from search) spotlights that release.
  const target = decodeURIComponent(useLocation().hash.slice(1))

  const list = useMemo(
    () =>
      releases.filter(
        (r) =>
          (genre === 'all' || r.genre === genre) &&
          (year === 'all' || r.year === Number(year)) &&
          (type === 'all' || r.type === type)
      ),
    [genre, year, type]
  )

  return (
    <>
      <Seo
        slug="releases"
        title={t('seo.releases.title')}
        description={t('seo.releases.description')}
        jsonLd={[
          breadcrumbSchema([{ name: t('nav.releases'), slug: 'releases' }], lang, t('common.breadcrumbHome')),
          ...releases.slice(0, 10).map((r) => musicReleaseSchema(r, lang)),
        ]}
      />

      <section className="page-hero bg-grid">
        <div className="container page-hero__inner">
          <Breadcrumb items={[{ label: t('nav.releases') }]} />
          <span className="eyebrow">{t('releasesPage.hero.eyebrow')}</span>
          <h1>{t('releasesPage.hero.title')}</h1>
          <p>{t('releasesPage.hero.subtitle')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filters" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 14 }}>
            <div className="filter-group">
              <span className="filter-group__label">{t('common.genre')}</span>
              <button type="button" className={`chip${genre === 'all' ? ' is-active' : ''}`} aria-pressed={genre === 'all'} onClick={() => setGenre('all')}>{t('common.all')}</button>
              {releaseGenres.map((g) => (
                <button key={g} className={`chip${genre === g ? ' is-active' : ''}`} onClick={() => setGenre(g)}>{g}</button>
              ))}
            </div>
            <div className="filter-group">
              <span className="filter-group__label">{t('common.year')}</span>
              <button type="button" className={`chip${year === 'all' ? ' is-active' : ''}`} aria-pressed={year === 'all'} onClick={() => setYear('all')}>{t('common.all')}</button>
              {releaseYears.map((y) => (
                <button key={y} className={`chip${String(year) === String(y) ? ' is-active' : ''}`} onClick={() => setYear(y)}>{y}</button>
              ))}
            </div>
            <div className="filter-group">
              <span className="filter-group__label">{t('common.type')}</span>
              <button type="button" className={`chip${type === 'all' ? ' is-active' : ''}`} aria-pressed={type === 'all'} onClick={() => setType('all')}>{t('common.all')}</button>
              {releaseTypes.map((ty) => (
                <button key={ty} className={`chip${type === ty ? ' is-active' : ''}`} onClick={() => setType(ty)}>{ty}</button>
              ))}
            </div>
          </div>

          {list.length ? (
            <div className="grid grid--cards" style={{ marginTop: 12 }}>
              {list.map((r) => <ReleaseCard key={r.slug} release={r} highlight={r.slug === target} />)}
            </div>
          ) : (
            <p className="muted" role="status">{t('releasesPage.noResults')}</p>
          )}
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
