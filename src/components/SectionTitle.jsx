export default function SectionTitle({ eyebrow, title, text, center, as: Tag = 'h2', children }) {
  return (
    <div className={`section-head${center ? ' section-head--center' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      {title && <Tag>{title}</Tag>}
      {text && <p>{text}</p>}
      {children}
    </div>
  )
}
