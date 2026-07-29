import { useState, useEffect, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import { useLang } from '../context/LangContext'
import PhotoUpload from './PhotoUpload'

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
  const { t, lang, setLang } = useLang()
  const [event, setEvent] = useState(null)
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [slideIndex, setSlideIndex] = useState(null)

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

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Gallery Header */}
      <div className="gallery-header">
        {event ? (
          <>
            <div className="eyebrow" style={{ color: event.accent_color || 'var(--gold)' }}>
              {t('brand')}
            </div>
            <h1 className="script" style={{ color: event.accent_color || 'var(--gold)' }}>
              {event.title}
            </h1>
            <div className="date">{formatDate(event.date, lang)}{timeRange(event) && ` · ${timeRange(event)}`}</div>
            {event.host_names && <div className="date">{event.host_names}</div>}
            <p className="invite" style={{ marginTop: 8 }}>{event.welcome_message}</p>

            {(event.venue_name || event.venue_address || event.contact_phone) && (
              <div className="ceremony-info">
                {event.venue_name && <div className="ceremony-venue">{event.venue_name}</div>}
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
          </>
        ) : (
          <>{loading && <div className="loading">{t('loading')}</div>}</>
        )}
        {!event && !loading && <div className="error">Event not found</div>}
      </div>

      {/* Upload Section */}
      {event && (
        <PhotoUpload eventId={event.id} eventSlug={slug} accentColor={event.accent_color || 'var(--gold)'} onUploaded={handleUploaded} />
      )}

      {/* Divider */}
      {photos.length > 0 && (
        <div style={{ textAlign: 'center', margin: '20px 0' }}>
          <div className="eyebrow">{photos.length} {t('photos')}</div>
        </div>
      )}

      {/* Photo Grid */}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '0 20px 60px' }}>
        {photos.length > 0 ? (
          <div className="photo-grid">
            {photos.map((p, i) => (
              <div key={p.id} className="photo-item" onClick={() => setSlideIndex(i)}>
                <img src={p.image_url} alt={p.guest_name || 'Guest photo'} loading="lazy" />
                {(p.guest_name || p.message) && (
                  <div className="overlay">
                    {p.guest_name && <strong>{p.guest_name}</strong>}
                    {p.message && <div>{p.message}</div>}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          !loading && (
            <div className="empty">
              <div style={{ fontSize: 48, marginBottom: 12 }}>📸</div>
              <h3>{t('noPhotos')}</h3>
            </div>
          )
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

      {/* Footer */}
      <div style={{ textAlign: 'center', padding: '20px', fontSize: 12, color: 'var(--ink-faint)' }}>
        <a href={pubUrl} style={{ textDecoration: 'none', color: 'inherit' }}>
          Powered by {t('brand')}
        </a>
      </div>
    </div>
  )
}
