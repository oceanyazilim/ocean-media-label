import LocalLink from './LocalLink.jsx'
import Icon from './Icon.jsx'
import { useI18n } from '../i18n/index.jsx'

export default function ServiceCard({ service, index }) {
  const { t } = useI18n()
  const name = t(`svc.${service.slug}.name`)
  const short = t(`svc.${service.slug}.short`)
  return (
    <LocalLink to={`services/${service.slug}`} className="svc-card" aria-label={name}>
      {index != null && <span className="svc-card__num">{String(index + 1).padStart(2, '0')}</span>}
      <span className="svc-card__icon"><Icon name={service.icon} size={22} /></span>
      <h3 className="svc-card__name">{name}</h3>
      <p className="svc-card__short">{short}</p>
      <span className="svc-card__arrow"><Icon name="arrow" size={18} /></span>
    </LocalLink>
  )
}
