import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import { useLang } from '../context/LangContext'
import QRCodeSection from './QRCodeSection'
import EventSettings from './EventSettings'

export default function Dashboard({ session }) {
  const { t } = useLang()
  const navigate = useNavigate()
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [activeTab, setActiveTab] = useState('gallery')
  const [photos, setPhotos] = useState([])
  const [showNewForm, setShowNewForm] = useState(false)
  const [createError, setCreateError] = useState('')

  const [form, setForm] = useState({
    title: '',
    couple_name: '',
    date: '',
    email: '',
    slug: ''
  })

  useEffect(() => {
    if (!session) { navigate('/login'); return }
    loadEvents()
  }, [session])

  async function loadEvents() {
    setLoading(true)
    const { data } = await supabase
      .from('events')
      .select('*')
      .order('date', { ascending: false })

    setEvents(data || [])
    setLoading(false)
  }

  async function selectEvent(event) {
    setSelectedEvent(event)
    setActiveTab('gallery')
    const { data } = await supabase
      .from('photos')
      .select('*')
      .eq('event_id', event.id)
      .order('created_at', { ascending: false })
    setPhotos(data || [])
  }

  async function createEvent(e) {
    e.preventDefault()
    const { data, error } = await supabase
      .from('events')
      .insert({
        slug: form.slug || form.title.toLowerCase().replace(/\s+/g, '-'),
        title: form.title,
        date: form.date,
        couple_name: form.couple_name,
        email: form.email || session.user.email,
        password_hash: 'managed-by-auth',
        is_active: true
      })
      .select()
      .single()

    if (error) {
      // Only admins hold an INSERT policy on events, so this is the expected
      // path for a couple — surface it instead of appearing to do nothing.
      setCreateError(error.code === '23505' ? t('errors.slugTaken') : t('errors.saveFailed'))
      return
    }

    if (data) {
      setShowNewForm(false)
      setCreateError('')
      setForm({ title: '', couple_name: '', date: '', email: '', slug: '' })
      loadEvents()
      selectEvent(data)
    }
  }

  async function deletePhoto(photoId) {
    if (!confirm('Delete this photo?')) return
    await supabase.from('photos').delete().eq('id', photoId)
    setPhotos(photos.filter(p => p.id !== photoId))
  }

  async function toggleApprove(photo) {
    await supabase.from('photos').update({ is_approved: !photo.is_approved }).eq('id', photo.id)
    setPhotos(photos.map(p => p.id === photo.id ? { ...p, is_approved: !p.is_approved } : p))
  }

  const siteUrl = import.meta.env.VITE_SITE_URL || window.location.origin

  if (loading) return <div className="page-center"><div className="loading">{t('loading')}</div></div>

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>{t('dashboard')}</h1>
        <div className="dashboard-actions">
          <button className="btn btn-sm btn-primary" onClick={() => setShowNewForm(!showNewForm)}>
            + {t('newEvent')}
          </button>
          <button className="btn btn-sm btn-ghost" onClick={() => supabase.auth.signOut()}>
            {t('logout')}
          </button>
        </div>
      </div>

      {/* New Event Form */}
      {showNewForm && (
        <div className="card" style={{ marginBottom: 20 }}>
          <form onSubmit={createEvent}>
            <div className="form-group">
              <label>{t('eventTitle')}</label>
              <input value={form.title} onChange={e => setForm({...form, title: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, '-')})} required />
            </div>
            <div className="form-group">
              <label>{t('coupleName')}</label>
              <input value={form.couple_name} onChange={e => setForm({...form, couple_name: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>{t('eventDate')}</label>
              <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>{t('slug')}</label>
              <input value={form.slug} onChange={e => setForm({...form, slug: e.target.value})} required />
            </div>
            {createError && <div className="form-error">{createError}</div>}
            <button type="submit" className="btn btn-primary btn-block">{t('createEvent')}</button>
          </form>
        </div>
      )}

      {/* Event List */}
      {!selectedEvent && events.length === 0 && (
        <div className="empty">
          <div style={{ fontSize: 48, marginBottom: 12 }}>🎊</div>
          <h3>{t('createEvent')}</h3>
        </div>
      )}

      {!selectedEvent && events.map(ev => (
        <div key={ev.id} className="event-card" onClick={() => selectEvent(ev)}>
          <h3>{ev.title}</h3>
          <div className="meta">{ev.couple_name} · {ev.date}</div>
          <div className="meta" style={{ fontSize: 12 }}>{siteUrl}/g/{ev.slug}</div>
          <div className="stats">
            <div className="stat"><div className="stat-num">—</div><div className="stat-label">{t('photos')}</div></div>
          </div>
        </div>
      ))}

      {/* Selected Event Detail */}
      {selectedEvent && (
        <>
          <div className="dashboard-header" style={{ borderTop: '1px solid var(--line)', paddingTop: 24 }}>
            <div>
              <h2>{selectedEvent.title}</h2>
              <div className="meta">{selectedEvent.couple_name} · {selectedEvent.date}</div>
              <div className="meta" style={{ fontSize: 12 }}>
                <a href={`${siteUrl}/g/${selectedEvent.slug}`} target="_blank" rel="noopener">
                  {siteUrl}/g/{selectedEvent.slug}
                </a>
              </div>
            </div>
            <button className="btn btn-sm btn-ghost" onClick={() => setSelectedEvent(null)}>← Back</button>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20, borderBottom: '1px solid var(--line)', paddingBottom: 12 }}>
            {['gallery', 'qr', 'settings'].map(tab => (
              <button
                key={tab}
                className={`btn btn-sm ${activeTab === tab ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === 'gallery' ? t('gallery') : tab === 'qr' ? t('qrCode') : t('settings')}
              </button>
            ))}
          </div>

          {/* Gallery Tab */}
          {activeTab === 'gallery' && (
            <>
              <div style={{ marginBottom: 12 }}>
                <span style={{ fontSize: 13, color: 'var(--ink-faint)' }}>{photos.length} {t('photos')}</span>
              </div>

              {photos.length === 0 ? (
                <div className="empty">{t('noPhotos')}</div>
              ) : (
                <div className="photo-grid">
                  {photos.map(p => (
                    <div key={p.id} className="photo-item" style={{ position: 'relative' }}>
                      <img src={p.image_url} alt="" />
                      <div className="overlay">
                        {p.guest_name && <strong>{p.guest_name}</strong>}
                        {p.message && <div>{p.message}</div>}
                      </div>
                      <div style={{ position: 'absolute', top: 4, right: 4, display: 'flex', gap: 4 }}>
                        <button
                          className="btn btn-sm"
                          style={{ padding: '2px 8px', fontSize: 11, background: p.is_approved ? '#22c55e' : '#f0f0f0', color: p.is_approved ? 'white' : '#666' }}
                          onClick={() => toggleApprove(p)}
                        >
                          {p.is_approved ? '✓' : '○'}
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          style={{ padding: '2px 8px', fontSize: 11 }}
                          onClick={() => deletePhoto(p.id)}
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* QR Tab */}
          {activeTab === 'qr' && (
            <QRCodeSection
              url={`${siteUrl}/g/${selectedEvent.slug}`}
              title={selectedEvent.title}
              coupleName={selectedEvent.couple_name}
              date={selectedEvent.date}
            />
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <EventSettings event={selectedEvent} onUpdate={(updated) => setSelectedEvent({...selectedEvent, ...updated})} />
          )}
        </>
      )}
    </div>
  )
}
