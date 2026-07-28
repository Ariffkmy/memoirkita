import { useLang } from '../context/LangContext'

/**
 * Wordmark logo. `height` is in px; width follows the 1307×412 aspect ratio.
 * `invert` renders it white for dark backgrounds.
 */
export default function Logo({ height = 28, invert = false, className = '', style }) {
  const { t } = useLang()

  return (
    <img
      src="/logo.png"
      alt={t('brand')}
      className={`brand-logo${invert ? ' brand-logo-invert' : ''}${className ? ' ' + className : ''}`}
      style={{ height, ...style }}
    />
  )
}
