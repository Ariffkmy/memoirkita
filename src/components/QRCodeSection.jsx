import { useRef } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import { useLang } from '../context/LangContext'
import Logo from './Logo'

export default function QRCodeSection({ url, title, coupleName, date }) {
  const { t } = useLang()
  const qrRef = useRef()

  function downloadQR() {
    const canvas = qrRef.current?.querySelector('canvas')
    if (!canvas) return
    const link = document.createElement('a')
    link.download = `memoirkita-${title?.toLowerCase().replace(/\s+/g, '-') || 'qrcode'}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <div className="qr-section" ref={qrRef}>
        <Logo height={32} style={{ margin: '0 auto' }} />
        <h3 style={{ fontFamily: 'var(--font-script)', fontSize: 24, margin: '8px 0 4px', color: 'var(--gold)' }}>
          {title}
        </h3>
        <div style={{ fontSize: 13, color: 'var(--ink-faint)', marginBottom: 12 }}>
          {coupleName} · {date}
        </div>
        <QRCodeCanvas value={url} size={200} fgColor="#1a1a2e" level="M" includeMargin />
        <p style={{ fontSize: 12, color: 'var(--ink-faint)', marginTop: 8 }}>{url}</p>
        <button className="btn btn-sm btn-outline" style={{ marginTop: 12 }} onClick={downloadQR}>
          {t('downloadQR')}
        </button>
      </div>
    </div>
  )
}
