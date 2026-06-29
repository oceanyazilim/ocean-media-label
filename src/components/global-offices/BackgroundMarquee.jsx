// Marquee band behind the globe — rows of the (localized) location word
// scrolling horizontally, with thin dividers between rows.
const ROWS = 6

export default function BackgroundMarquee({ word = 'Location' }) {
  const phrase = `  ${word}  ✦`
  const unit = Array.from({ length: 8 }, () => phrase).join('')
  return (
    <div className="go-marquee" aria-hidden="true">
      <div className="go-marquee__band">
        {Array.from({ length: ROWS }).map((_, r) => (
          <div className={`go-marquee__row${r % 2 ? ' go-marquee__row--alt' : ''}`} key={r}>
            <div className="go-marquee__track">
              <span>{unit}</span><span>{unit}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
