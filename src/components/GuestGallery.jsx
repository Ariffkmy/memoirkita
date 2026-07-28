import { useState, useEffect, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import { useLang } from '../context/LangContext'
import PhotoUpload from './PhotoUpload'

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
            <div className="date">{event.date}</div>
            <p className="invite" style={{ marginTop: 8 }}>{event.welcome_message}</p>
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
