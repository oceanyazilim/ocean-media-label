import LocalLink from './LocalLink.jsx'
import { useI18n } from '../i18n/index.jsx'

/** items: [{ label, to }]  — last item rendered as current (no link). */
export default function Breadcrumb({ items = [] }) {
  const { t } = useI18n()
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <LocalLink to="">{t('common.breadcrumbHome')}</LocalLink>
      {items.map((item, i) => (
        <span key={i} style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
          <span className="breadcrumb__sep">/</span>
          {i === items.length - 1 || !item.to ? (
            <span aria-current="page" style={{ color: 'var(--muted)' }}>{item.label}</span>
          ) : (
            <LocalLink to={item.to}>{item.label}</LocalLink>
          )}
        </span>
      ))}
    </nav>
  )
}
