import { useState } from 'react'

// ── Icons ──
const UploadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
  </svg>
)

const MessageIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.9-.9L3 21l1.9-4.1a8.4 8.4 0 0 1-.9-3.9 8.4 8.4 0 0 1 8.4-8.4h.6a8.4 8.4 0 0 1 8 8z" />
  </svg>
)

const AudioIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />
  </svg>
)

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8 5v14l11-7z" />
  </svg>
)

const CameraIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
    <circle cx="12" cy="13" r="4" />
  </svg>
)

const photos = [
  { emoji: '💍', tone: 'a', name: 'Aina' },
  { emoji: '📸', tone: 'b', name: 'Hafiz' },
  { emoji: '💐', tone: 'c', name: 'Nurul' },
  { emoji: '🥂', tone: 'd', name: 'Danial' },
  { emoji: '🎊', tone: 'b', name: 'Siti' },
  { emoji: '❤️', tone: 'a', name: 'Amir' },
]

const wishes = [
  { name: 'Aina', msg: 'Cantik sangat majlis korang! Semoga kekal bahagia hingga ke syurga.', time: '2 minit lalu' },
  { name: 'Hafiz', msg: 'Selamat pengantin baru! Barakallahu lakuma wa baraka alaikuma.', time: '18 minit lalu' },
  { name: 'Nurul', msg: 'Tahniah kakak! Sweetnya korang berdua hari ni.', time: '1 jam lalu' },
]

const tracks = [
  { title: 'Ucapan Ayah', sub: 'Rakaman suara · 0:42', active: true },
  { title: 'Nasyid Walimah', sub: 'Lagu latar · 3:15', active: false },
  { title: 'Ucapan Sahabat', sub: 'Rakaman suara · 1:08', active: false },
]

const TABS = [
  { id: 'upload', label: 'Upload', Icon: UploadIcon },
  { id: 'message', label: 'Message', Icon: MessageIcon },
  { id: 'audio', label: 'Audio', Icon: AudioIcon },
]

/**
 * Phone-framed preview of the guest-facing gallery. Header fields come from
 * props so the create-gallery form can drive it live; the tab content is
 * illustrative sample data.
 */
export default function GalleryPreview({
  couple = 'Nama Anda & Nama Pasangan',
  date = 'Tarikh majlis',
  venue = 'Tempat majlis',
}) {
  const [tab, setTab] = useState('upload')

  return (
    <div className="phone-frame">
      <div className="phone-speaker" />
      <div className="phone-screen">

        <header className="mg-hero">
          <div className="mg-hero-eyebrow">Walimatulurus</div>
          <h2 className="mg-hero-couple">{couple}</h2>
          <div className="mg-hero-date">{date}</div>
          <div className="mg-hero-venue">{venue}</div>
        </header>

        <div className="mg-body">
          {tab === 'upload' && (
            <>
              <button className="mg-upload-zone" type="button">
                <span className="mg-upload-icon"><CameraIcon /></span>
                <strong>Muat Naik Gambar</strong>
                <span className="mg-upload-hint">Tekan untuk ambil selfie atau pilih dari galeri</span>
              </button>
              <div className="mg-section-label">24 gambar</div>
              <div className="mg-photo-grid">
                {photos.map((p, i) => (
                  <div key={i} className={`sample-tile sample-tone-${p.tone}`}>
                    <span className="sample-emoji">{p.emoji}</span>
                    <div className="sample-overlay"><strong>{p.name}</strong></div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'message' && (
            <>
              <div className="mg-card mg-wish-form">
                <strong>Tinggalkan Ucapan</strong>
                <div className="mg-input">Nama anda</div>
                <div className="mg-input mg-input-area">Tulis ucapan anda di sini…</div>
                <div className="mg-btn-primary">Hantar Ucapan</div>
              </div>
              <div className="mg-section-label">38 ucapan</div>
              {wishes.map((w, i) => (
                <div key={i} className="mg-card mg-wish">
                  <div className="mg-wish-top">
                    <span className="mg-avatar">{w.name[0]}</span>
                    <div>
                      <strong>{w.name}</strong>
                      <span className="mg-wish-time">{w.time}</span>
                    </div>
                  </div>
                  <p>{w.msg}</p>
                </div>
              ))}
            </>
          )}

          {tab === 'audio' && (
            <>
              <div className="mg-card mg-player">
                <button className="mg-play" type="button" aria-label="Main"><PlayIcon /></button>
                <div className="mg-player-meta">
                  <strong>Ucapan Ayah</strong>
                  <span>Rakaman suara · 0:42</span>
                </div>
              </div>
              <div className="mg-wave">
                {[14, 26, 38, 22, 44, 30, 18, 36, 48, 24, 32, 20, 40, 28, 16, 34].map((h, i) => (
                  <span key={i} style={{ height: h }} />
                ))}
              </div>
              <div className="mg-section-label">Rakaman tetamu</div>
              {tracks.map((tr, i) => (
                <div key={i} className={`mg-card mg-track ${tr.active ? 'active' : ''}`}>
                  <span className="mg-track-play"><PlayIcon /></span>
                  <div>
                    <strong>{tr.title}</strong>
                    <span>{tr.sub}</span>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        <nav className="mg-tabbar">
          {TABS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              className={`mg-tab ${tab === id ? 'active' : ''}`}
              onClick={() => setTab(id)}
              aria-current={tab === id}
            >
              <Icon />
              <span>{label}</span>
            </button>
          ))}
        </nav>

      </div>
    </div>
  )
}
