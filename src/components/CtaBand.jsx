import LocalLink from './LocalLink.jsx'
import Icon from './Icon.jsx'

export default function CtaBand({ title, text, primary, primaryTo = 'apply', secondary, secondaryTo = 'contact' }) {
  return (
    <section className="section section--tight">
      <div className="container">
        <div className="cta-band">
          <div className="cta-band__inner">
            <h2>{title}</h2>
            {text && <p>{text}</p>}
            <div className="cta-row" style={{ justifyContent: 'center' }}>
              {primary && (
                <LocalLink to={primaryTo} className="btn btn--primary">
                  {primary} <Icon name="arrow" size={18} />
                </LocalLink>
              )}
              {secondary && (
                <LocalLink to={secondaryTo} className="btn btn--ghost">{secondary}</LocalLink>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
