import { useState, useEffect, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import { useLang } from '../context/LangContext'
import PhotoUpload from './PhotoUpload'
import Logo from './Logo'

// ── Tab bar icons ──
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

const TABS = [
  { id: 'upload', label: 'Upload', Icon: UploadIcon },
  { id: 'message', label: 'Message', Icon: MessageIcon },
  { id: 'audio', label: 'Audio', Icon: AudioIcon },
]

function formatDate(date, lang) {
  if (!date) return ''
  // The DATE column is 'YYYY-MM-DD'; parse as local so the day never shifts.
  const [y, m, d] = date.split('-').map(Number)
  if (!y || !m || !d) return date
  return new Date(y, m - 1, d).toLocaleDateString(lang === 'ms' ? 'ms-MY' : 'en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  })
}

/** 'HH:MM:SS' columns rendered as e.g. '11:00 – 16:00'. */
function timeRange({ ceremony_start, ceremony_end }) {
  const start = ceremony_start?.slice(0, 5)
  const end = ceremony_end?.slice(0, 5)
  if (start && end) return `${start} – ${end}`
  return start || end || ''
}

export default function GuestGallery() {
  const { slug } = useParams()
  const { t, lang } = useLang()
  const [event, setEvent] = useState(null)
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [slideIndex, setSlideIndex] = useState(null)
  const [tab, setTab] = useState('upload')

  useEffect(() => {
    if (!slug) return
    loadEvent()
  }, [slug])

  async function loadEvent() {
    setLoading(true)
    const { data: ev } = await supabase
      .from('events')
      .select('*')
      .eq('slug', slug)
      .single()

    if (ev) {
      setEvent(ev)
      const { data: ph } = await supabase
        .from('photos')
        .select('*')
        .eq('event_id', ev.id)
        .eq('is_approved', true)
        .order('created_at', { ascending: false })

      setPhotos(ph || [])
    }
    setLoading(false)
  }

  const handleUploaded = useCallback(() => {
    loadEvent()
  }, [slug])

  const pubUrl = import.meta.env.VITE_SITE_URL || window.location.origin
  const accent = event?.accent_color || 'var(--sedetik-pink)'
  const wishes = photos.filter((p) => p.message?.trim())

  if (loading) return <div className="loading">{t('loading')}</div>
  if (!event) return <div className="error">Event not found</div>

  return (
    <div className="mg-app">
      {/* Couple header */}
      <header className="mg-hero">
        <div className="mg-hero-eyebrow" style={{ color: accent }}>Walimatulurus</div>
        <h1 className="mg-hero-couple">{event.couple_name || event.title}</h1>
        <div className="mg-hero-date">
          {formatDate(event.date, lang)}{timeRange(event) && ` · ${timeRange(event)}`}
        </div>
        {/* `venue` comes from the signup wizard, `venue_name` from the admin form. */}
        {(event.venue || event.venue_name) && (
          <div className="mg-hero-venue">{event.venue || event.venue_name}</div>
        )}
        {event.host_names && <div className="mg-hero-date">{event.host_names}</div>}
        {event.welcome_message && <p className="mg-hero-welcome">{event.welcome_message}</p>}

        {(event.venue_address || event.contact_phone || event.venue_map_url) && (
          <div className="ceremony-info">
            {event.venue_address && <div className="ceremony-line">{event.venue_address}</div>}
            {event.contact_phone && (
              <div className="ceremony-line">
                <a href={`tel:${event.contact_phone.replace(/\s+/g, '')}`}>{event.contact_phone}</a>
              </div>
            )}
            {event.venue_map_url && (
              <a
                className="btn btn-sm btn-outline"
                style={{ marginTop: 10 }}
                href={event.venue_map_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('getDirections')}
              </a>
            )}
          </div>
        )}
      </header>

      {/* Tab content */}
      <div className="mg-body">
        {tab === 'upload' && (
          <>
            <PhotoUpload
              eventId={event.id}
              eventSlug={slug}
              accentColor={accent}
              onUploaded={handleUploaded}
            />

            <div className="mg-section-label">{photos.length} {t('photos')}</div>

            {photos.length > 0 ? (
              <div className="mg-photo-grid">
                {photos.map((p, i) => (
                  <div key={p.id} className="mg-photo" onClick={() => setSlideIndex(i)}>
                    <img src={p.image_url} alt={p.guest_name || 'Guest photo'} loading="lazy" />
                    {p.guest_name && (
                      <div className="sample-overlay"><strong>{p.guest_name}</strong></div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="mg-empty">
                <div className="mg-empty-icon">📸</div>
                <p>{t('noPhotos')}</p>
              </div>
            )}
          </>
        )}

        {tab === 'message' && (
          <>
            <div className="mg-section-label">{wishes.length} ucapan</div>
            {wishes.length > 0 ? (
              wishes.map((w) => (
                <div key={w.id} className="mg-card mg-wish">
                  <div className="mg-wish-top">
                    <span className="mg-avatar" style={{ color: accent }}>
                      {(w.guest_name || '?')[0]}
                    </span>
                    <div>
                      <strong>{w.guest_name || 'Tetamu'}</strong>
                      <span className="mg-wish-time">{formatDate(w.created_at)}</span>
                    </div>
                  </div>
                  <p>{w.message}</p>
                </div>
              ))
            ) : (
              <div className="mg-empty">
                <div className="mg-empty-icon">💌</div>
                <p>Belum ada ucapan. Jadilah yang pertama!</p>
              </div>
            )}
            <button className="btn btn-primary btn-block" onClick={() => setTab('upload')}>
              Tinggalkan Ucapan
            </button>
          </>
        )}

        {tab === 'audio' && (
          <>
            <div className="mg-section-label">Lagu majlis</div>
            {event.audio_url ? (
              <div className="mg-card">
                <audio src={event.audio_url} controls style={{ width: '100%' }} />
              </div>
            ) : (
              <div className="mg-empty">
                <div className="mg-empty-icon">🎵</div>
                <p>Belum ada lagu majlis ditetapkan.</p>
              </div>
            )}
          </>
        )}
      </div>

      {/* Slideshow */}
      {slideIndex !== null && (
        <div className="slideshow" onClick={() => setSlideIndex(null)}>
          <img src={photos[slideIndex]?.image_url} alt="" />
          {(photos[slideIndex]?.guest_name || photos[slideIndex]?.message) && (
            <div className="msg">
              {photos[slideIndex]?.guest_name && <strong>{photos[slideIndex].guest_name}</strong>}
              {photos[slideIndex]?.message && <div>{photos[slideIndex].message}</div>}
            </div>
          )}
          <div style={{ position: 'absolute', top: 20, right: 20, color: 'white', fontSize: 14, opacity: 0.7 }}>
            {slideIndex + 1} / {photos.length}
          </div>
        </div>
      )}

      {/* Powered by */}
      <a className="mg-powered" href={pubUrl}>
        Powered by <Logo height={16} style={{ opacity: 0.75 }} />
      </a>

      {/* Bottom menu */}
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
  )
}
