import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Logo from './Logo'
import WhatsAppButton from './WhatsAppButton'

// ── Inline SVGs ──
const CheckIcon = () => (
  <svg className="pricing-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

const BadgeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
)

const QRIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
  </svg>
)

const featuresData = [
  { icon: '🖼️', title: 'Galeri Langsung', desc: 'Gambar muncul serta-merta dalam galeri yang cantik sebaik tetamu memuat naik. Lihat dinding gambar dipenuhi sepanjang majlis anda.' },
  { icon: '📱', title: 'Tanpa App', desc: 'Tetamu imbas kod QR di dewan dan muat naik terus dalam pelayar. Tiada muat turun, tiada pendaftaran, tiada kerumitan.' },
  { icon: '🔒', title: 'Peribadi Secara Lalai', desc: 'Galeri anda hanya boleh dilihat oleh tetamu yang mengimbas kod QR. Tiada penyenaraian awam, tiada pengindeksan carian.' },
  { icon: '⚡', title: 'Persediaan Segera', desc: 'Cipta galeri, dapatkan kod QR, dan terus live dalam bawah dua minit. Tiada apa-apa untuk dipasang atau ditetapkan.' },
]

const howData = [
  { icon: '✍️', step: '01', title: 'Cipta Majlis', desc: 'Sediakan galeri perkahwinan anda dalam bawah 2 minit. Masukkan nama, tarikh, dan pilih tema anda.' },
  { icon: '📱', step: '02', title: 'Kongsi Kod QR', desc: 'Cetak atau paparkan kod QR di pintu masuk dewan, meja hadiah, atau ruang makan — atau kongsi pautan terus.' },
  { icon: '🎉', step: '03', title: 'Nikmati Kenangan', desc: 'Lihat galeri dipenuhi secara langsung. Tetamu tekan untuk ambil selfie atau muat naik dari galeri telefon.' },
]

const qrCases = [
  { icon: '🎁', title: 'Meja Hadiah', desc: 'Letakkan kod QR di meja hadiah — tetamu imbas sambil menyerahkan hadiah dan menulis ucapan.' },
  { icon: '🚪', title: 'Pintu Masuk Dewan', desc: 'Letakkan kod QR di pintu masuk supaya tetamu dapat merakam detik ketibaan mereka.' },
  { icon: '🪑', title: 'Ruang Tempat Duduk', desc: 'Paparkan di meja makan supaya tetamu boleh melayari dan muat naik dengan santai.' },
]

const pricingData = [
  {
    name: 'Galeri Percuma',
    price: 'RM 0',
    original: null,
    badge: null,
    featured: false,
    features: ['1 majlis perkahwinan', '50 gambar', 'Dinding galeri langsung', 'Penjanaan kod QR', 'Penyesuaian asas', 'Pengurusan kelulusan'],
    btn: { label: 'Mula Percuma', primary: true },
  },
  {
    name: 'Galeri Premium',
    price: 'RM 49',
    original: 'RM 99',
    badge: 'Popular',
    featured: true,
    features: ['Majlis tanpa had', 'Gambar tanpa had', 'Mod tayangan slaid langsung', 'Muat turun kod QR', 'Warna aksen tersuai', 'Ucapan tetamu', 'Luluskan dan padam', 'Sokongan keutamaan'],
    btn: { label: 'Dapatkan Premium', primary: true },
  },
  {
    name: 'Pakej Bundle',
    price: 'RM 99',
    original: 'RM 199',
    badge: 'Nilai Terbaik',
    featured: false,
    features: ['Semua dalam Premium', 'Padanan fon tersuai', 'Mesej aluan tersuai', 'Gambar pilihan utama', 'Sokongan pelbagai majlis', 'Penjenamaan white-label', 'Penyenaraian pilihan'],
    btn: { label: 'Dapatkan Bundle', primary: false },
  },
]

const faqData = [
  { q: 'Bagaimana tetamu muat naik gambar?', a: 'Tetamu imbas kod QR di dewan menggunakan kamera telefon. Ia akan membuka halaman galeri di mana mereka boleh ambil selfie atau muat naik dari galeri telefon. Tiada muat turun app atau akaun diperlukan.' },
  { q: 'Adakah tetamu perlu bayar atau mendaftar?', a: 'Tidak. Galeri ini percuma sepenuhnya untuk tetamu. Mereka hanya imbas kod QR dan muat naik — tiada pendaftaran, tiada bayaran, tiada kerumitan.' },
  { q: 'Boleh saya kawal gambar mana yang dipaparkan?', a: 'Boleh. Dari dashboard anda, anda boleh meluluskan, memadam, atau menonjolkan gambar. Hanya gambar yang diluluskan akan dilihat tetamu.' },
  { q: 'Berapa lama gambar akan kekal?', a: 'Galeri anda kekal selagi anda mahu. Kami cadangkan biarkan ia aktif sebulan selepas majlis supaya tetamu boleh melawat semula.' },
  { q: 'Boleh saya kongsi galeri selepas majlis?', a: 'Boleh! Pautan yang sama berfungsi selepas majlis. Kongsikan dengan keluarga yang tidak dapat hadir, atau letakkan di laman web perkahwinan anda.' },
  { q: 'Bagaimana jika saya perlukan lebih banyak gambar?', a: 'Semua pelan termasuk ruang simpanan yang lumayan. Jika anda perlukan lebih — naik taraf sahaja atau hubungi kami. Tiada data dipadam tanpa notis.' },
]

const heroSlides = [1, 2, 3, 4, 5]

export default function Landing() {
  const navigate = useNavigate()
  const [openFaq, setOpenFaq] = useState(null)
  const [slide, setSlide] = useState(0)

  // Auto-advance the hero background
  useEffect(() => {
    const id = setInterval(() => {
      setSlide((i) => (i + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="landing">

      {/* ─── HERO ─── */}
      <section className="landing-hero">
        <div className="landing-hero-bg" aria-hidden="true">
          {heroSlides.map((n, i) => (
            <img
              key={n}
              src={`/hero/${n}.jpg`}
              alt=""
              className={i === slide ? 'is-active' : ''}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          ))}
        </div>
        <div className="landing-hero-inner">
          <div className="landing-hero-text">
            <div className="landing-hero-tag">Guestbook Digital untuk Pasangan Malaysia</div>
            <h1 className="landing-hero-headline">
              Guestbook Digital Untuk<br />
              <em>Hari Perkahwinan Anda</em>
            </h1>
            <p className="landing-hero-sub">
              Guestbook digital untuk pasangan Malaysia. Tetamu imbas QR, ambil gambar selfie, dan tinggalkan ucapan — tanpa app, tanpa log masuk.
            </p>
            <div className="landing-hero-actions">
              <button className="btn btn-primary" onClick={() => navigate('/cipta')}>Cipta Galeri Anda</button>
              <button className="btn btn-ghost" onClick={() => navigate('/contoh')}>Contoh Galeri</button>
            </div>
            <div className="landing-hero-badge-row">
              <span className="landing-hero-badge"><BadgeIcon /> Tanpa muat turun app</span>
              <span className="landing-hero-badge"><QRIcon /> Muat naik segera</span>
              <span className="landing-hero-badge"><CheckIcon /> Ada pelan percuma</span>
            </div>
          </div>

          {/* Right column — reserved for the phone mock */}
          <div className="landing-hero-visual" />
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section id="how-it-works" className="landing-section landing-section-white">
        <div className="landing-section-inner">
          <div className="landing-section-label">Cara Ia Berfungsi</div>
          <h2 className="landing-section-title">Tiga langkah mudah</h2>
          <p className="landing-section-desc">Sediakan galeri perkahwinan anda dalam beberapa minit. Tiada kemahiran teknikal diperlukan.</p>
          <div className="how-grid">
            {howData.map((h, i) => (
              <div key={i} className="how-step">
                <div className="how-icon-box">{h.icon}</div>
                <h3>{h.title}</h3>
                <p>{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── QR USE CASES ─── */}
      <section id="qr" className="landing-section landing-section-cream">
        <div className="landing-section-inner">
          <div className="landing-section-label">Di Mana Nak Letak Kod QR</div>
          <h2 className="landing-section-title">Letak di mana-mana tetamu berhenti seketika</h2>
          <p className="landing-section-desc">Semakin mudah kod QR anda dilihat, semakin banyak gambar anda kumpul.</p>
          <div className="qr-cases-grid">
            {qrCases.map((c, i) => (
              <div key={i} className="qr-case-card">
                <div className="qr-case-icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section id="features" className="landing-section landing-section-white">
        <div className="landing-section-inner">
          <div className="landing-section-label">Kenapa MemoirKita</div>
          <h2 className="landing-section-title">Direka untuk majlis perkahwinan Malaysia</h2>
          <p className="landing-section-desc">Ringkas, cantik, dan dibina mengikut cara tetamu anda benar-benar guna telefon mereka.</p>
          <div className="feature-grid">
            {featuresData.map((f, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon-wrap">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRICING ─── */}
      <section id="pricing" className="landing-section landing-section-white">
        <div className="landing-section-inner">
          <div className="landing-section-label">Harga Mudah</div>
          <h2 className="landing-section-title">Pilih pelan anda</h2>
          <p className="landing-section-desc">Mula percuma, naik taraf bila perlu. Tiada caj tersembunyi.</p>
          <div className="pricing-grid">
            {pricingData.map((p, i) => (
              <div key={i} className={`pricing-card ${p.featured ? 'featured' : ''}`}>
                {p.badge && <div className="pricing-badge">{p.badge}</div>}
                <div className="pricing-name">{p.name}</div>
                <div className="pricing-price">{p.price} <span>/majlis</span></div>
                {p.original && <div className="pricing-original"><s>{p.original}</s> /majlis</div>}
                <ul className="pricing-features">
                  {p.features.map((f, j) => (
                    <li key={j}><CheckIcon /> {f}</li>
                  ))}
                </ul>
                <div className="pricing-actions">
                  <button className={`btn ${p.btn.primary ? 'btn-primary' : 'btn-outline'}`}>
                    {p.btn.label}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section id="faq" className="landing-section landing-section-cream">
        <div className="landing-section-inner">
          <div className="landing-section-label">Soalan Lazim</div>
          <h2 className="landing-section-title">Soalan biasa</h2>
          <p className="landing-section-desc">Semua yang anda perlu tahu tentang MemoirKita.</p>
          <div className="faq-list">
            {faqData.map((faq, i) => (
              <div key={i} className="faq-item">
                <button
                  className={`faq-question ${openFaq === i ? 'open' : ''}`}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  {faq.q}
                  <span className={`faq-arrow ${openFaq === i ? 'open' : ''}`}>▼</span>
                </button>
                {openFaq === i && (
                  <div className="faq-answer">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="landing-cta">
        <div className="landing-cta-inner">
          <h2>Sedia untuk cipta galeri anda?</h2>
          <p>Sediakan guestbook perkahwinan anda dalam bawah 2 minit. Tetamu anda pasti suka.</p>
          <button className="btn" onClick={() => navigate('/cipta')}>Cipta Galeri Anda</button>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="landing-footer">
        <div className="landing-footer-inner">
          <div>
            <div className="landing-footer-brand"><Logo height={44} invert /></div>
            <p className="landing-footer-desc">Galeri perkahwinan langsung untuk pasangan Malaysia. Setiap tetamu. Setiap senyuman. Setiap detik.</p>
            <div className="landing-footer-social">
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="TikTok">🎵</a>
            </div>
          </div>
          <div className="landing-footer-col">
            <h4>Produk</h4>
            <a href="#how-it-works">Cara Ia Berfungsi</a>
            <a href="#">Harga</a>
            <a href="#">Galeri Demo</a>
            <a href="#">Soalan Lazim</a>
          </div>
          <div className="landing-footer-col">
            <h4>Syarikat</h4>
            <a href="#">Tentang Kami</a>
            <a href="#">Blog</a>
            <a href="#">Hubungi</a>
            <a href="#">Privasi</a>
          </div>
          <div className="landing-footer-col">
            <h4>Sokongan</h4>
            <a href="#">Pusat Bantuan</a>
            <a href="#">Terma Penggunaan</a>
            <a href="#">Polisi Bayaran Balik</a>
          </div>
        </div>
        <div className="landing-footer-bottom">
          <span>© 2026 MemoirKita. Dibuat di Malaysia 🇲🇾</span>
        </div>
      </footer>

      <WhatsAppButton />

    </div>
  )
}
