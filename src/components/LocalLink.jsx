import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/index.jsx'
import { buildPath } from '../i18n/paths.js'

/**
 * Language-aware Link. `to` is a slug ('about', 'services/label-services',
 * or '' for home). Automatically prefixes the active language.
 */
export default function LocalLink({ to = '', children, ...rest }) {
  const { lang } = useI18n()
  return (
    <Link to={buildPath(to, lang)} {...rest}>
      {children}
    </Link>
  )
}
