import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import { useLang } from '../context/LangContext'
import EventForm from './EventForm'

export default function AdminDashboard() {
  const { t } = useLang()
  const navigate = useNavigate()
  const [events, setEvents] = useState([])
  const [photoStats, setPhotoStats] = useState({})
  const [loading, setLoading] = useState(true)
  // null = list view, 'new' = create form, otherwise the event id being edited
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    setLoading(true)
    const [{ data: ev }, { data: ph }] = await Promise.all([
      supabase.from('events').select('*').order('created_at', { ascending: false }),
      supabase.from('photos').select('id, event_id, guest_name'),
    ])

    const stats = {}
    ;(ph || []).forEach((p) => {
      if (!stats[p.event_id]) stats[p.event_id] = { total: 0, guests: new Set() }
      stats[p.event_id].total += 1
      const name = p.guest_name?.trim().toLowerCase()
      if (name) stats[p.event_id].guests.add(name)
    })

    setEvents(ev || [])
    setPhotoStats(stats)
    setLoading(false)
  }

  function describeError(error) {
    if (!error) return ''
    // 23505 = unique_violation, which here always means the slug is taken.
    if (error.code === '23505') return t('errors.slugTaken')
    return error.message || t('errors.saveFailed')
  }

  async function createEvent(payload) {
    const { error } = await supabase.from('events').insert({
      ...payload,
      // Couples authenticate through Supabase Auth; this column is a legacy
      // NOT NULL that the app no longer reads.
      password_hash: 'managed-by-auth',
    })
    if (error) return describeError(error)
    setEditing(null)
    await loadData()
  }

  async function updateEvent(id, payload) {
    const { error } = await supabase
      .from('events')
      .update({ ...payload, updated_at: new Date().toISOString() })
      .eq('id', id)
    if (error) return describeError(error)
    setEditing(null)
    await loadData()
  }

  async function toggleActive(ev) {
    const { error } = await supabase
      .from('events')
      .update({ is_active: !ev.is_active, updated_at: new Date().toISOString() })
      .eq('id', ev.id)
    if (error) {
      alert(describeError(error))
      return
    }
    setEvents((list) => list.map((e) => (e.id === ev.id ? { ...e, is_active: !e.is_active } : e)))
  }

  async function deleteEvent(ev) {
    const count = photoStats[ev.id]?.total || 0
    if (!confirm(t('confirmDeleteEvent', { name: ev.title, count }))) return
    // Photos cascade via the events FK; storage objects are left in place.
    const { error } = await supabase.from('events').delete().eq('id', ev.id)
    if (error) {
      alert(describeError(error))
      return
    }
    await loadData()
  }

  const siteUrl = import.meta.env.VITE_SITE_URL || window.location.origin
  const totalEvents = events.length
  const activeEvents = events.filter((e) => e.is_active).length
  const totalPhotos = Object.values(photoStats).reduce((sum, s) => sum + s.total, 0)
  const totalGuests = Object.values(photoStats).reduce((sum, s) => sum + s.guests.size, 0)

  if (loading) return <div className="page-center"><div className="loading">{t('loading')}</div></div>

  const editingEvent = editing && editing !== 'new' ? events.find((e) => e.id === editing) : null

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>{t('adminHeading')}</h1>
        <div className="dashboard-actions">
          <button className="btn btn-sm btn-primary" onClick={() => setEditing(editing === 'new' ? null : 'new')}>
            + {t('newEvent')}
          </button>
          <button className="btn btn-sm btn-ghost" onClick={() => navigate('/dashboard')}>{t('dashboard')}</button>
          <button className="btn btn-sm btn-ghost" onClick={() => supabase.auth.signOut()}>{t('logout')}</button>
        </div>
      </div>

      {editing === 'new' && (
        <div className="card" style={{ marginBottom: 24 }}>
          <h2 className="admin-section-title" style={{ marginTop: 0 }}>{t('registerEvent')}</h2>
          <EventForm
            ownerFields
            submitLabel={t('createEvent')}
            onSubmit={createEvent}
            onCancel={() => setEditing(null)}
          />
        </div>
      )}

      {editingEvent && (
        <div className="card" style={{ marginBottom: 24 }}>
          <h2 className="admin-section-title" style={{ marginTop: 0 }}>
            {t('editEvent')} — {editingEvent.title}
          </h2>
          <EventForm
            key={editingEvent.id}
            event={editingEvent}
            ownerFields
            submitLabel={t('save')}
            onSubmit={(payload) => updateEvent(editingEvent.id, payload)}
            onCancel={() => setEditing(null)}
          />
        </div>
      )}

      <div className="admin-stat-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-num">{totalEvents}</div>
          <div className="admin-stat-label">{t('totalEvents')}</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-num">{activeEvents}</div>
          <div className="admin-stat-label">{t('activeEvents')}</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-num">{totalPhotos}</div>
          <div className="admin-stat-label">{t('totalPhotos')}</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-num">{totalGuests}</div>
          <div className="admin-stat-label">{t('totalGuests')}</div>
        </div>
      </div>

      <h2 className="admin-section-title">{t('allEvents')}</h2>

      {events.length === 0 ? (
        <div className="empty">{t('noEventsYet')}</div>
      ) : (
        events.map((ev) => {
          const s = photoStats[ev.id] || { total: 0, guests: new Set() }
          return (
            <div key={ev.id} className="event-card admin-event-card">
              <div>
                <h3>
                  {ev.title}
                  {!ev.is_active && <span className="admin-inactive-tag">{t('inactive')}</span>}
                </h3>
                <div className="meta">{ev.couple_name} · {ev.date}</div>
                {ev.venue_name && (
                  <div className="meta">
                    {ev.venue_name}
                    {ev.ceremony_start && ` · ${ev.ceremony_start.slice(0, 5)}`}
                    {ev.ceremony_end && `–${ev.ceremony_end.slice(0, 5)}`}
                  </div>
                )}
                <div className="meta" style={{ fontSize: 12 }}>
                  <a href={`${siteUrl}/g/${ev.slug}`} target="_blank" rel="noopener noreferrer">
                    {siteUrl}/g/{ev.slug}
                  </a>
                </div>
                <div className="meta" style={{ fontSize: 11 }}>{ev.email}</div>
                <div className="admin-card-actions">
                  <button className="btn btn-sm btn-ghost" onClick={() => setEditing(ev.id)}>{t('edit')}</button>
                  <button className="btn btn-sm btn-ghost" onClick={() => toggleActive(ev)}>
                    {ev.is_active ? t('deactivate') : t('activate')}
                  </button>
                  <button className="btn btn-sm btn-danger" onClick={() => deleteEvent(ev)}>{t('delete')}</button>
                </div>
              </div>
              <div className="stats">
                <div className="stat">
                  <div className="stat-num">{s.total}</div>
                  <div className="stat-label">{t('photos')}</div>
                </div>
                <div className="stat">
                  <div className="stat-num">{s.guests.size}</div>
                  <div className="stat-label">{t('guests')}</div>
                </div>
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}
