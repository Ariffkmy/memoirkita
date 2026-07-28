import { useNavigate } from 'react-router-dom'
import GalleryPreview from './GalleryPreview'

const EVENT = {
  couple: 'Ariff & Atiqah',
  date: '12 Disember 2026',
  venue: 'Dewan Seri Endon, Putrajaya',
}

export default function SampleGallery() {
  const navigate = useNavigate()

  return (
    <section className="showcase">
      <div className="showcase-intro">
        <div className="landing-section-label">Galeri Contoh</div>
        <h1 className="landing-section-title">Beginilah rupa galeri anda</h1>
        <p className="landing-section-desc">
          Inilah yang tetamu anda lihat selepas mengimbas kod QR — terus dalam telefon mereka.
        </p>
      </div>

      <GalleryPreview {...EVENT} />

      <div className="sample-actions">
        <button className="btn btn-primary" onClick={() => navigate('/cipta')}>Cipta Galeri Anda</button>
        <button className="btn btn-ghost" onClick={() => navigate('/')}>Kembali</button>
      </div>
    </section>
  )
}
