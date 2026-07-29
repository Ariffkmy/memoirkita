import { useState } from 'react'
import { useLang } from '../context/LangContext'

export const COLORS = [
  { name: 'Gold', value: '#c9a94e' },
  { name: 'Rose', value: '#e11d48' },
  { name: 'Sage', value: '#84a98c' },
  { name: 'Navy', value: '#1e3a5f' },
  { name: 'Blush', value: '#f4a0b0' },
  { name: 'Terracotta', value: '#cc6b49' },
  { name: 'Lavender', value: '#9b87f5' },
  { name: 'Teal', value: '#0d9488' },
]

export function slugify(text) {
  return (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
}

const EMPTY = {
  title: '',
  couple_name: '',
  date: '',
  slug: '',
  email: '',
  welcome_message: 'Scan to share your wishes!',
  venue_name: '',
  venue_address: '',
  venue_map_url: '',
  ceremony_start: '',
  ceremony_end: '',
  host_names: '',
  contact_phone: '',
  accent_color: '#c9a94e',
  font_pair: 'playfair-inter',
  is_active: true,
}

/**
 * Shared create/edit form for an event.
 *
 * `ownerFields` exposes slug / email / active-toggle — admin-only, because
 * changing a slug invalidates QR codes already printed for the venue.
 */
export default function EventForm({
  event = null,
  ownerFields = false,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const { t } = useLang()

  // Normalise: DB nulls become '' so the inputs stay controlled.
  const [form, setForm] = useState(() => {
    const base = { ...EMPTY }
    if (event) {
      for (const key of Object.keys(EMPTY)) {
        const val = event[key]
        if (val !== null && val !== undefined) base[key] = val
      }
      // TIME columns come back as 'HH:MM:SS'; <input type="time"> wants 'HH:MM'.
      base.ceremony_start = base.ceremony_start.slice(0, 5)
      base.ceremony_end = base.ceremony_end.slice(0, 5)
    }
    return base
  })
  const [slugTouched, setSlugTouched] = useState(!!event)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const set = (patch) => setForm((f) => ({ ...f, ...patch }))

  function handleTitleChange(value) {
    // Keep the slug tracking the title until the admin edits the slug directly.
    set(slugTouched ? { title: value } : { title: value, slug: slugify(value) })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const slug = slugify(form.slug || form.title)
    if (ownerFields && !slug) {
      setError(t('errors.slugRequired'))
      return
    }

    setSaving(true)
    const payload = { ...form, slug }
    // Empty strings are not valid DATE/TIME values — send NULL instead.
    for (const key of ['date', 'ceremony_start', 'ceremony_end']) {
      if (!payload[key]) payload[key] = null
    }
    if (!ownerFields) {
      delete payload.slug
      delete payload.email
      delete payload.is_active
    }

    const err = await onSubmit(payload)
    if (err) setError(err)
    setSaving(false)
  }

  return (
    <form className="settings-form" onSubmit={handleSubmit}>
      <div className="form-section-title">{t('sectionBasics')}</div>

      <div className="form-group">
        <label>{t('eventTitle')}</label>
        <input value={form.title} onChange={(e) => handleTitleChange(e.target.value)} required />
      </div>

      <div className="form-group">
        <label>{t('coupleName')}</label>
        <input value={form.couple_name} onChange={(e) => set({ couple_name: e.target.value })} required />
      </div>

      <div className="form-group">
        <label>{t('eventDate')}</label>
        <input type="date" value={form.date} onChange={(e) => set({ date: e.target.value })} required />
      </div>

      {ownerFields && (
        <>
          <div className="form-group">
            <label>{t('slug')}</label>
            <input
              value={form.slug}
              onChange={(e) => { setSlugTouched(true); set({ slug: e.target.value }) }}
              onBlur={(e) => set({ slug: slugify(e.target.value) })}
              required
            />
            <div className="form-hint">/g/{slugify(form.slug || form.title) || '…'} — {t('slugHint')}</div>
          </div>

          <div className="form-group">
            <label>{t('email')}</label>
            <input type="email" value={form.email} onChange={(e) => set({ email: e.target.value })} required />
            <div className="form-hint">{t('emailHint')}</div>
          </div>
        </>
      )}

      <div className="form-section-title">{t('sectionCeremony')}</div>

      <div className="form-group">
        <label>{t('venueName')}</label>
        <input value={form.venue_name} onChange={(e) => set({ venue_name: e.target.value })} />
      </div>

      <div className="form-group">
        <label>{t('venueAddress')}</label>
        <textarea value={form.venue_address} onChange={(e) => set({ venue_address: e.target.value })} rows={2} />
      </div>

      <div className="form-group">
        <label>{t('venueMapUrl')}</label>
        <input
          type="url"
          placeholder="https://maps.app.goo.gl/…"
          value={form.venue_map_url}
          onChange={(e) => set({ venue_map_url: e.target.value })}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>{t('ceremonyStart')}</label>
          <input type="time" value={form.ceremony_start} onChange={(e) => set({ ceremony_start: e.target.value })} />
        </div>
        <div className="form-group">
          <label>{t('ceremonyEnd')}</label>
          <input type="time" value={form.ceremony_end} onChange={(e) => set({ ceremony_end: e.target.value })} />
        </div>
      </div>

      <div className="form-group">
        <label>{t('hostNames')}</label>
        <input
          value={form.host_names}
          onChange={(e) => set({ host_names: e.target.value })}
          placeholder={t('hostNamesHint')}
        />
      </div>

      <div className="form-group">
        <label>{t('contactPhone')}</label>
        <input type="tel" value={form.contact_phone} onChange={(e) => set({ contact_phone: e.target.value })} />
      </div>

      <div className="form-section-title">{t('sectionLook')}</div>

      <div className="form-group">
        <label>{t('welcomeMsg')}</label>
        <textarea value={form.welcome_message} onChange={(e) => set({ welcome_message: e.target.value })} rows={2} />
      </div>

      <div className="form-group">
        <label>{t('accentColor')}</label>
        <div className="color-picker">
          {COLORS.map((c) => (
            <div
              key={c.value}
              className={`color-swatch ${form.accent_color === c.value ? 'selected' : ''}`}
              style={{ background: c.value }}
              onClick={() => set({ accent_color: c.value })}
              title={c.name}
            />
          ))}
        </div>
      </div>

      <div className="form-group">
        <label>{t('fontPair')}</label>
        <select value={form.font_pair} onChange={(e) => set({ font_pair: e.target.value })}>
          <option value="playfair-inter">Playfair Display + Inter</option>
          <option value="cormorant-montserrat">Cormorant Garamond + Montserrat</option>
          <option value="dancing-josefin">Dancing Script + Josefin Sans</option>
        </select>
      </div>

      {ownerFields && (
        <div className="form-group">
          <label className="form-check">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) => set({ is_active: e.target.checked })}
            />
            <span>{t('activeEvent')}</span>
          </label>
          <div className="form-hint">{t('activeEventHint')}</div>
        </div>
      )}

      {error && <div className="form-error">{error}</div>}

      <div className="form-actions">
        <button type="submit" className="btn btn-primary btn-block" disabled={saving}>
          {saving ? t('loading') : (submitLabel || t('save'))}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-ghost btn-block" onClick={onCancel} disabled={saving}>
            {t('cancel')}
          </button>
        )}
      </div>
    </form>
  )
}
