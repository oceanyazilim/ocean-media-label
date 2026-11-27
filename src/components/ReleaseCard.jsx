import CoverArt from './CoverArt.jsx'
import Icon from './Icon.jsx'
import { useI18n } from '../i18n/index.jsx'

// Placeholder '#' links are treated as "not available yet" and not rendered.
const real = (href) => (href && href !== '#' ? href : null)

export default function ReleaseCard({ release, showLinks = true, highlight = false }) {
  const { t } = useI18n()
  const spotify = real(release.links?.spotify)
  const appleMusic = real(release.links?.appleMusic)
  const youtube = real(release.links?.youtube)
  return (
    <article className={`release${highlight ? ' is-highlighted' : ''}`} id={release.slug}>
      <div className="cover">
        <CoverArt src={release.cover} seed={release.seed} title={release.title} artist={release.artist} alt={release.alt || `${release.title} — ${release.artist}`} />
      </div>
      <div>
        <h3 className="release__title" lang="en">{release.title}</h3>
        <div className="release__meta">{release.artist}</div>
        <div className="release__tags">
          <span className="tag tag--accent">{release.genre}</span>
          <span className="tag">{release.date}</span>
          {release.type && <span className="tag">{release.type}</span>}
        </div>
      </div>
      {showLinks && (spotify || appleMusic || youtube) && (
        <div className="release__links">
          {spotify && <a href={spotify} target="_blank" rel="noreferrer" aria-label={`${t('cta.listen')} ${release.title} on Spotify`}><Icon name="spotify" size={18} /></a>}
          {appleMusic && <a href={appleMusic} target="_blank" rel="noreferrer" aria-label={`${t('cta.listen')} ${release.title} on Apple Music`}><Icon name="apple" size={18} /></a>}
          {youtube && <a href={youtube} target="_blank" rel="noreferrer" aria-label={`${t('cta.listen')} ${release.title} on YouTube`}><Icon name="youtube" size={18} /></a>}
        </div>
      )}
    </article>
  )
}
