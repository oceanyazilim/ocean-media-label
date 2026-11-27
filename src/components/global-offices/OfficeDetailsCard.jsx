import { motion } from 'framer-motion'
import { useI18n } from '../../i18n/index.jsx'

// Details card — animates in when a marker is clicked (no empty state).
export default function OfficeDetailsCard({ office, onClose }) {
  const { t } = useI18n()
  return (
    <motion.div
      className="go-card"
      initial={{ opacity: 0, x: 36, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 36, scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 280, damping: 28 }}
    >
      <button className="go-card__close" onClick={onClose} aria-label={t('common.close')}>×</button>
      <span className="go-card__type" style={{ '--c': office.flagColors[0] }}>{office.type}</span>
      <h3 className="go-card__city">{office.city}</h3>
      <span className="go-card__country">{office.country}</span>
      <p className="go-card__desc">{office.description}</p>
      <div className="go-card__flags" aria-hidden="true">
        <span style={{ background: office.flagColors[0] }} />
        <span style={{ background: office.flagColors[1] }} />
      </div>
    </motion.div>
  )
}
