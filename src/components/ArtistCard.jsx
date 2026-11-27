import CoverArt from './CoverArt.jsx'

// `id` makes the card a link target (/artists#slug — used by search and the
// home roster); `highlight` marks the one the visitor was sent to.
export default function ArtistCard({ artist, highlight = false }) {
  return (
    <article className={`artist${highlight ? ' is-highlighted' : ''}`} id={artist.slug}>
      <div className="cover">
        <CoverArt src={artist.image} seed={artist.seed} title={artist.name} artist={artist.genre} variant="artist" alt={artist.alt || artist.name} />
      </div>
      <h3 className="artist__name" lang="en">{artist.name}</h3>
      <div className="artist__genre">{artist.genre} · {artist.country}</div>
      <p className="artist__bio">{artist.bio}</p>
    </article>
  )
}
