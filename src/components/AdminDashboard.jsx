import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import { useLang } from '../context/LangContext'

export default function AdminDashboard() {
  const { t } = useLang()
  const navigate = useNavigate()
  const [events, setEvents] = useState([])
  const [photoStats, setPhotoStats] = useState({})
  const [loading, setLoading] = useState(true)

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

  const siteUrl = import.meta.env.VITE_SITE_URL || window.location.origin
  const totalEvents = events.length
  const activeEvents = events.filter((e) => e.is_active).length
  const totalPhotos = Object.values(photoStats).reduce((sum, s) => sum + s.total, 0)
  const totalGuests = Object.values(photoStats).reduce((sum, s) => sum + s.guests.size, 0)

  if (loading) return <div className="page-center"><div className="loading">{t('loading')}</div></div>

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>{t('adminHeading')}</h1>
        <div className="dashboard-actions">
          <button className="btn btn-sm btn-ghost" onClick={() => navigate('/dashboard')}>{t('dashboard')}</button>
          <button className="btn btn-sm btn-ghost" onClick={() => supabase.auth.signOut()}>{t('logout')}</button>
        </div>
      </div>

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
                <div className="meta" style={{ fontSize: 12 }}>
                  <a href={`${siteUrl}/g/${ev.slug}`} target="_blank" rel="noopener noreferrer">
                    {siteUrl}/g/{ev.slug}
                  </a>
                </div>
                <div className="meta" style={{ fontSize: 11 }}>{ev.email}</div>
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
