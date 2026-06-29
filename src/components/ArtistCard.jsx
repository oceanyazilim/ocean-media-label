import CoverArt from './CoverArt.jsx'

export default function ArtistCard({ artist }) {
  return (
    <article className="artist">
      <div className="cover">
        <CoverArt src={artist.image} seed={artist.seed} title={artist.name} artist={artist.genre} variant="artist" alt={artist.alt || artist.name} />
      </div>
      <div className="artist__name">{artist.name}</div>
      <div className="artist__genre">{artist.genre} · {artist.country}</div>
      <p className="artist__bio">{artist.bio}</p>
    </article>
  )
}
