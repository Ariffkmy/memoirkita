import { useState } from 'react'
import { supabase } from '../supabaseClient'
import { useLang } from '../context/LangContext'

const COLORS = [
  { name: 'Gold', value: '#c9a94e' },
  { name: 'Rose', value: '#e11d48' },
  { name: 'Sage', value: '#84a98c' },
  { name: 'Navy', value: '#1e3a5f' },
  { name: 'Blush', value: '#f4a0b0' },
  { name: 'Terracotta', value: '#cc6b49' },
  { name: 'Lavender', value: '#9b87f5' },
  { name: 'Teal', value: '#0d9488' },
]

export default function EventSettings({ event, onUpdate }) {
  const { t } = useLang()
  const [form, setForm] = useState({
    title: event.title || '',
    couple_name: event.couple_name || '',
    welcome_message: event.welcome_message || 'Scan to share your wishes!',
    accent_color: event.accent_color || '#c9a94e',
    font_pair: event.font_pair || 'playfair-inter',
  })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setSaved(false)

    const { error } = await supabase
      .from('events')
      .update(form)
      .eq('id', event.id)

    if (!error) {
      setSaved(true)
      onUpdate(form)
      setTimeout(() => setSaved(false), 3000)
    }
    setSaving(false)
  }

  return (
    <form className="settings-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>{t('eventTitle')}</label>
        <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} required />
      </div>

      <div className="form-group">
        <label>{t('coupleName')}</label>
        <input value={form.couple_name} onChange={e => setForm({...form, couple_name: e.target.value})} required />
      </div>

      <div className="form-group">
        <label>{t('welcomeMsg')}</label>
        <textarea value={form.welcome_message} onChange={e => setForm({...form, welcome_message: e.target.value})} />
      </div>

      <div className="form-group">
        <label>{t('accentColor')}</label>
        <div className="color-picker">
          {COLORS.map(c => (
            <div
              key={c.value}
              className={`color-swatch ${form.accent_color === c.value ? 'selected' : ''}`}
              style={{ background: c.value }}
              onClick={() => setForm({...form, accent_color: c.value})}
              title={c.name}
            />
          ))}
        </div>
      </div>

      <div className="form-group">
        <label>Font Pair</label>
        <select value={form.font_pair} onChange={e => setForm({...form, font_pair: e.target.value})}>
          <option value="playfair-inter">Playfair Display + Inter</option>
          <option value="cormorant-montserrat">Cormorant Garamond + Montserrat</option>
          <option value="dancing-josefin">Dancing Script + Josefin Sans</option>
        </select>
      </div>

      <button type="submit" className="btn btn-primary btn-block" disabled={saving}>
        {saving ? t('loading') : t('save')}
      </button>

      {saved && <div className="toast">{t('saved')}</div>}
    </form>
  )
}
