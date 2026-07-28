import { useState, useRef } from 'react'
import { supabase } from '../supabaseClient'
import { useLang } from '../context/LangContext'

export default function PhotoUpload({ eventId, eventSlug, accentColor, onUploaded }) {
  const { t } = useLang()
  const fileRef = useRef()
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [guestName, setGuestName] = useState('')
  const [message, setMessage] = useState('')
  const [uploading, setUploading] = useState(false)
  const [done, setDone] = useState(false)
  const [dragOver, setDragOver] = useState(false)

  function handleFile(e) {
    const f = e.target.files?.[0]
    if (!f) return
    setFile(f)
    setPreview(URL.createObjectURL(f))
  }

  function handleDrop(e) {
    e.preventDefault()
    setDragOver(false)
    const f = e.dataTransfer.files[0]
    if (f && f.type.startsWith('image/')) {
      setFile(f)
      setPreview(URL.createObjectURL(f))
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!file || !guestName.trim()) return
    setUploading(true)

    try {
      // Upload to storage
      const ext = file.name.split('.').pop()
      const fileName = `${eventSlug}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('memoir-photos')
        .upload(fileName, file)

      if (uploadError) throw uploadError

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('memoir-photos')
        .getPublicUrl(fileName)

      // Insert into database
      const { error: dbError } = await supabase
        .from('photos')
        .insert({
          event_id: eventId,
          image_url: publicUrl,
          guest_name: guestName.trim(),
          message: message.trim(),
          is_approved: true
        })

      if (dbError) throw dbError

      setDone(true)
      onUploaded()
    } catch (err) {
      alert(t('errors.uploadFailed'))
    } finally {
      setUploading(false)
    }
  }

  function reset() {
    setFile(null)
    setPreview(null)
    setGuestName('')
    setMessage('')
    setDone(false)
  }

  if (done) {
    return (
      <div className="upload-section" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
        <p style={{ marginBottom: 16 }}>{t('thankYou', { name: guestName })}</p>
        <button className="btn btn-outline btn-sm" onClick={reset}>{t('uploadPhoto')}</button>
      </div>
    )
  }

  return (
    <div className="upload-section">
      <form onSubmit={handleSubmit}>
        {!preview ? (
          <div
            className={`upload-zone ${dragOver ? 'dragover' : ''}`}
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
          >
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              capture="environment"
              style={{ display: 'none' }}
              onChange={handleFile}
            />
            <div className="icon">📸</div>
            <p style={{ fontWeight: 600, marginBottom: 4 }}>{t('uploadPhoto')}</p>
            <p style={{ fontSize: 13, color: 'var(--ink-faint)' }}>{t('uploadHint')}</p>
          </div>
        ) : (
          <div style={{ marginBottom: 16 }}>
            <img src={preview} alt="Preview" style={{ width: '100%', maxHeight: 300, objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
            <button type="button" className="btn btn-sm btn-ghost" style={{ marginTop: 8 }} onClick={() => { setFile(null); setPreview(null) }}>Change photo</button>
          </div>
        )}

        {preview && (
          <>
            <div className="form-group">
              <label>{t('yourName')}</label>
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Ahmad & Siti"
                required
              />
            </div>
            <div className="form-group">
              <label>{t('yourMessage')}</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Selamat pengantin baru! 🎊"
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary btn-block"
              disabled={uploading || !guestName.trim()}
            >
              {uploading ? t('sending') : t('send')}
            </button>
          </>
        )}
      </form>
    </div>
  )
}
