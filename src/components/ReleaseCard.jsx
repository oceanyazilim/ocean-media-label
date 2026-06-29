import CoverArt from './CoverArt.jsx'
import Icon from './Icon.jsx'
import { useI18n } from '../i18n/index.jsx'

export default function ReleaseCard({ release, showLinks = true }) {
  const { t } = useI18n()
  return (
    <article className="release">
      <div className="cover">
        <CoverArt src={release.cover} seed={release.seed} title={release.title} artist={release.artist} alt={release.alt || `${release.title} — ${release.artist}`} />
      </div>
      <div>
        <div className="release__title">{release.title}</div>
        <div className="release__meta">{release.artist}</div>
        <div className="release__tags">
          <span className="tag tag--accent">{release.genre}</span>
          <span className="tag">{release.date}</span>
          {release.type && <span className="tag">{release.type}</span>}
        </div>
      </div>
      {showLinks && (
        <div className="flex gap-12" style={{ marginTop: 2 }}>
          {release.links?.spotify && <a href={release.links.spotify} aria-label={`${t('cta.listen')} ${release.title} on Spotify`} className="muted"><Icon name="spotify" size={18} /></a>}
          {release.links?.appleMusic && <a href={release.links.appleMusic} aria-label={`${t('cta.listen')} ${release.title} on Apple Music`} className="muted"><Icon name="apple" size={18} /></a>}
          {release.links?.youtube && <a href={release.links.youtube} aria-label={`${t('cta.listen')} ${release.title} on YouTube`} className="muted"><Icon name="youtube" size={18} /></a>}
        </div>
      )}
    </article>
  )
}
