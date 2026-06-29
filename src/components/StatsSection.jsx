import { useI18n } from '../i18n/index.jsx'

export default function StatsSection() {
  const { tArr } = useI18n()
  const items = tArr('home.stats.items')
  return (
    <div className="stats">
      {items.map((s, i) => (
        <div className="stat" key={i}>
          <div className="stat__value">{s.value}</div>
          <div className="stat__label">{s.label}</div>
        </div>
      ))}
    </div>
  )
}
