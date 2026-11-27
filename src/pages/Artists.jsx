import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import ArtistCard from '../components/ArtistCard.jsx'
import CtaBand from '../components/CtaBand.jsx'
import Breadcrumb from '../components/Breadcrumb.jsx'
import { useI18n } from '../i18n/index.jsx'
import { artists, artistGenres } from '../data/artists.js'
import { breadcrumbSchema, musicGroupSchema } from '../utils/schema.js'

export default function Artists() {
  const { t, lang } = useI18n()
  const [genre, setGenre] = useState('all')
  // /artists#slug (from search or the home roster) spotlights that artist.
  const target = decodeURIComponent(useLocation().hash.slice(1))
  const list = genre === 'all' ? artists : artists.filter((a) => a.genre === genre)

  return (
    <>
      <Seo
        slug="artists"
        title={t('seo.artists.title')}
        description={t('seo.artists.description')}
        jsonLd={[
          breadcrumbSchema([{ name: t('nav.artists'), slug: 'artists' }], lang, t('common.breadcrumbHome')),
          ...artists.slice(0, 8).map((a) => musicGroupSchema(a, lang)),
        ]}
      />

      <section className="page-hero bg-grid">
        <div className="container page-hero__inner">
          <Breadcrumb items={[{ label: t('nav.artists') }]} />
          <span className="eyebrow">{t('artistsPage.hero.eyebrow')}</span>
          <h1>{t('artistsPage.hero.title')}</h1>
          <p>{t('artistsPage.hero.subtitle')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="muted" style={{ maxWidth: 720, marginBottom: 30 }}>{t('artistsPage.intro')}</p>
          <div className="filters">
            <span className="filter-group__label">{t('common.genre')}</span>
            <button type="button" className={`chip${genre === 'all' ? ' is-active' : ''}`} aria-pressed={genre === 'all'} onClick={() => setGenre('all')}>{t('common.all')}</button>
            {artistGenres.map((g) => (
              <button key={g} className={`chip${genre === g ? ' is-active' : ''}`} onClick={() => setGenre(g)}>{g}</button>
            ))}
          </div>
          {list.length ? (
            <div className="grid grid--4">
              {list.map((a) => <ArtistCard key={a.slug} artist={a} highlight={a.slug === target} />)}
            </div>
          ) : (
            <p className="muted" role="status">{t('artistsPage.noResults')}</p>
          )}
        </div>
      </section>

      <CtaBand
        title={t('artistsPage.submitTitle')}
        text={t('artistsPage.submitText')}
        primary={t('cta.submitMusic')}
        secondary={t('cta.contactTeam')}
      />
    </>
  )
}
