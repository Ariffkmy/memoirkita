import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import QRCodeSection from './QRCodeSection'
import GalleryPreview from './GalleryPreview'

function formatDate(value) {
  if (!value) return ''
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleDateString('ms-MY', { day: 'numeric', month: 'long', year: 'numeric' })
}

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/&/g, 'dan')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
}

export default function CreateGallery() {
  const navigate = useNavigate()
  const [step, setStep] = useState('details')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [needsConfirm, setNeedsConfirm] = useState(false)

  const [form, setForm] = useState({
    yourName: '',
    partnerName: '',
    date: '',
    venue: '',
    slug: '',
    email: '',
    password: '',
  })

  const coupleName = [form.yourName.trim(), form.partnerName.trim()].filter(Boolean).join(' & ')
  const slug = form.slug || slugify(coupleName)
  const galleryUrl = `${import.meta.env.VITE_SITE_URL || window.location.origin}/g/${slug}`

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!slug) {
      setError('Sila masukkan nama anda dan nama pasangan.')
      return
    }

    setSaving(true)

    const { data, error: authError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: {
          slug,
          title: coupleName,
          date: form.date,
          couple_name: coupleName,
          venue: form.venue,
        },
      },
    })

    if (authError) {
      setSaving(false)
      setError(
        authError.message?.includes('already')
          ? 'Emel ini sudah didaftarkan. Sila log masuk.'
          : 'Gagal mencipta galeri. Sila cuba lagi.'
      )
      return
    }

    // With email confirmation on, Supabase does not error for an address that
    // is already registered — it returns a user with no identities. Without
    // this check we would show a QR for a gallery that was never created.
    if (data?.user && data.user.identities?.length === 0) {
      setSaving(false)
      setError('Emel ini sudah didaftarkan. Sila log masuk.')
      return
    }

    // The event row is written by a trigger on auth.users. Confirm it landed,
    // so we never hand out a QR that resolves to "Event not found".
    const { data: created } = await supabase
      .from('events')
      .select('slug')
      .eq('slug', slug)
      .maybeSingle()

    setSaving(false)

    if (!created) {
      setError(
        'Akaun anda dicipta tetapi galeri gagal dijana. Sila hubungi kami — ' +
        'pencetus pangkalan data (on_auth_user_created) mungkin belum dipasang.'
      )
      return
    }

    setNeedsConfirm(!data?.session)
    setStep('qr')
  }

  if (step === 'qr') {
    return (
      <section className="create-wrap">
        <div className="create-inner">
          <div className="landing-section-label">Siap!</div>
          <h1 className="landing-section-title">Kod QR galeri anda</h1>
          <p className="landing-section-desc">
            Cetak atau paparkan kod QR ini di majlis. Tetamu imbas, terus masuk ke galeri anda.
          </p>

          <QRCodeSection
            url={galleryUrl}
            title={coupleName}
            coupleName={coupleName}
            date={formatDate(form.date)}
          />

          {needsConfirm && (
            <p className="create-note">
              Kami telah hantar emel pengesahan ke <strong>{form.email}</strong>. Sahkan emel
              tersebut untuk mengurus galeri anda dari dashboard.
            </p>
          )}

          <div className="create-actions">
            <button className="btn btn-primary" onClick={() => navigate(`/g/${slug}`)}>
              Lihat Galeri Saya
            </button>
            <button className="btn btn-ghost" onClick={() => navigate('/dashboard')}>
              Ke Dashboard
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="create-wrap">
      <div className="create-inner create-inner-wide">
        <div className="landing-section-label">Langkah 1 daripada 2</div>
        <h1 className="landing-section-title">Butiran majlis anda</h1>
        <p className="landing-section-desc">
          Isikan butiran ini dan kami terus jana kod QR untuk tetamu anda.
        </p>

        <div className="create-split">
          <form className="create-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Nama Anda</label>
              <input
                type="text"
                value={form.yourName}
                onChange={(e) => set('yourName', e.target.value)}
                placeholder="Ariff"
                required
              />
            </div>

            <div className="form-group">
              <label>Nama Pasangan</label>
              <input
                type="text"
                value={form.partnerName}
                onChange={(e) => set('partnerName', e.target.value)}
                placeholder="Atiqah"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Tarikh Majlis</label>
            <input type="date" value={form.date} onChange={(e) => set('date', e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Tempat Majlis</label>
            <input
              type="text"
              value={form.venue}
              onChange={(e) => set('venue', e.target.value)}
              placeholder="Dewan Seri Endon, Putrajaya"
              required
            />
          </div>

          <div className="form-group">
            <label>Pautan Galeri</label>
            <div className="create-slug">
              <span>/g/</span>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => set('slug', slugify(e.target.value))}
                placeholder={slugify(coupleName) || 'ariff-dan-atiqah'}
              />
            </div>
            <p className="create-hint">{galleryUrl}</p>
          </div>

          <hr className="create-divider" />

          <p className="create-hint create-hint-block">
            Akaun ini untuk anda mengurus galeri — luluskan gambar dan muat turun kod QR.
          </p>

          <div className="form-group">
            <label>Emel</label>
            <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Kata Laluan</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => set('password', e.target.value)}
              required
              minLength={6}
            />
          </div>

          {error && <div className="error create-error">{error}</div>}

          <button type="submit" className="btn btn-primary btn-block" disabled={saving}>
            {saving ? 'Mencipta…' : 'Jana Kod QR'}
          </button>
        </form>

        <div className="create-preview">
          <div className="create-preview-label">Pratonton galeri anda</div>
          <GalleryPreview
            couple={coupleName || 'Nama Anda & Nama Pasangan'}
            date={formatDate(form.date) || 'Tarikh majlis'}
            venue={form.venue || 'Tempat majlis'}
          />

          <div className="create-preview-actions">
            <a
              className={`btn btn-outline btn-sm ${slug ? '' : 'is-disabled'}`}
              href={slug ? `/g/${slug}` : undefined}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!slug}
            >
              Buka Pautan Galeri
            </a>
            <p className="create-hint">{galleryUrl}</p>
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}
