import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'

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
  { icon: '🖼️', title: 'Live Gallery', desc: 'Photos appear instantly in a beautiful gallery as guests upload. Watch the wall fill throughout your event.' },
  { icon: '📱', title: 'No App Required', desc: 'Guests scan a QR code at the venue and upload directly in browser. No download, no sign-up, no friction.' },
  { icon: '🔒', title: 'Private by Default', desc: 'Your gallery is only visible to guests who scan the QR. No public listings, no search indexing.' },
  { icon: '🌐', title: 'Bilingual Support', desc: 'Full English and Malay (Bahasa Melayu) interface. Your guests can switch with one tap.' },
]

const howData = [
  { icon: '✍️', step: '01', title: 'Create Event', desc: 'Set up your wedding gallery in under 2 minutes. Add your names, date, and choose your theme.' },
  { icon: '📱', step: '02', title: 'Share QR Code', desc: 'Print or display the QR at your venue entrance, gift table, or dining area — or share the link directly.' },
  { icon: '🎉', step: '03', title: 'Enjoy Memories', desc: 'Watch the gallery fill in real-time. Guests tap to take a selfie or upload from their camera roll.' },
]

const qrCases = [
  { icon: '🎁', title: 'Gift Table', desc: 'Place the QR at your gift table — guests scan while leaving presents and writing wishes.' },
  { icon: '🚪', title: 'Venue Entrance', desc: 'Put the QR at the entrance for guests to capture their arrival moment.' },
  { icon: '🪑', title: 'Seating Area', desc: 'Display at dining tables so guests browse and upload at their leisure.' },
]

const testimonials = [
  { text: 'Guests loved it! So many people told us it was the best part of the reception — seeing everyone\'s photos come in live.', author: 'Aina & Hafiz', event: 'December 2025' },
  { text: 'Simple and elegant. Our parents even managed to upload without help. The QR setup at the gift table was perfect.', author: 'Sarah & Adam', event: 'March 2026' },
  { text: 'The live slideshow at dinner was magical. Everyone kept checking the wall throughout the night. Highly recommended!', author: 'Diana & Riz', event: 'January 2026' },
  { text: 'We had 200 guests and got 150 photos. Even the uncles figured it out. Best decision for our wedding.', author: 'Amira & Danial', event: 'February 2026' },
]

const pricingData = [
  {
    name: 'Free Gallery',
    price: 'RM 0',
    original: null,
    badge: null,
    features: ['1 wedding event', '50 photos', 'Live gallery wall', 'QR code generation', 'Basic customisation', 'Approval management'],
    btn: { label: 'Start Free', primary: true },
  },
  {
    name: 'Premium Gallery',
    price: 'RM 49',
    original: 'RM 99',
    badge: 'Popular',
    features: ['Unlimited events', 'Unlimited photos', 'Live slideshow mode', 'QR code download', 'Custom accent colour', 'Guest messages', 'Approve and delete', 'Priority support'],
    btn: { label: 'Get Premium', primary: true },
  },
  {
    name: 'Bundle Deal',
    price: 'RM 99',
    original: 'RM 199',
    badge: 'Best Value',
    features: ['Everything in Premium', 'Custom font pairing', 'Custom welcome message', 'Photo featured highlight', 'Multi-event support', 'White-label branding', 'Featured listing'],
    btn: { label: 'Get the Bundle', primary: false },
  },
]

const faqData = [
  { q: 'How do guests upload photos?', a: 'Guests scan a QR code at your venue with their phone camera. This opens the gallery page where they can take a selfie or upload from their gallery. No app download or account needed.' },
  { q: 'Do guests need to pay or sign up?', a: 'No. The gallery is completely free for guests. They just scan the QR and upload — no sign-up, no payment, no friction.' },
  { q: 'Can I control which photos appear?', a: 'Yes. From your dashboard, you can approve, delete, or highlight photos. Only approved photos are visible to guests.' },
  { q: 'How long do photos stay?', a: 'Your gallery stays up as long as you want. We recommend keeping it active for a month after your wedding so guests can revisit.' },
  { q: 'Can I share the gallery after the event?', a: 'Yes! The same link works after your event. Share it with family who couldn\'t attend, or embed it on your wedding website.' },
  { q: 'What happens if I need more photos?', a: 'All plans include generous storage. If you need more — just upgrade or contact us. No data is ever deleted without notice.' },
]

export default function Landing() {
  const { t, lang, setLang } = useLang()
  const navigate = useNavigate()
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <div className="landing">

      {/* ─── HERO ─── */}
      <section className="landing-hero">
        <div className="landing-hero-inner">
          <div className="landing-hero-text">
            <div className="landing-hero-tag">Digital Guestbook for Malaysian Couples</div>
            <h1 className="landing-hero-headline">
              Photos, wishes, and memories<br />
              <em>in a moment</em>
            </h1>
            <p className="landing-hero-sub">
              Buku tetamu digital untuk pasangan Malaysia. Tetamu imbas QR, ambil gambar selfie, dan tinggalkan ucapan — tanpa app, tanpa log masuk.
            </p>
            <div className="landing-hero-actions">
              <button className="btn btn-primary" onClick={() => navigate('/g/demo')}>Create Free Gallery</button>
              <button className="btn btn-ghost" onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}>See How It Works</button>
            </div>
            <div className="landing-hero-badge-row">
              <span className="landing-hero-badge"><BadgeIcon /> No app download</span>
              <span className="landing-hero-badge"><QRIcon /> Instant upload</span>
              <span className="landing-hero-badge"><CheckIcon /> Free tier available</span>
            </div>
          </div>

          <div className="landing-hero-visual">
            <div className="hero-phone-mockup">
              <div className="hero-phone-notch"><div></div></div>
              <div className="hero-phone-screen">
                <div className="hero-phone-header">
                  <span className="hero-phone-header-left">MemoirKita</span>
                  <span style={{ fontSize: 10, color: '#999' }}>4 photos</span>
                </div>
                <div className="hero-phone-grid">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="hero-phone-thumb">
                      {['📸','💐','🎊','💍','🥂','❤️'][i]}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="hero-floating-card hero-floating-card-1">
              <div className="hero-floating-dot" style={{ background: '#f8e8e4' }}>📸</div>
              <div>
                <div className="hero-floating-text">87 photos uploaded</div>
                <div style={{ fontSize: 11, color: '#999' }}>2 mins ago</div>
              </div>
            </div>
            <div className="hero-floating-card hero-floating-card-2">
              <div className="hero-floating-dot" style={{ background: '#f0fdf4' }}>🎊</div>
              <div>
                <div className="hero-floating-text">Selamat pengantin baru!</div>
                <div style={{ fontSize: 11, color: '#999' }}>Guest message</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <div className="landing-stats">
        <div className="landing-stats-inner">
          <div><div className="landing-stat-num">500+</div><div className="landing-stat-label">Events hosted</div></div>
          <div><div className="landing-stat-num">25K+</div><div className="landing-stat-label">Photos uploaded</div></div>
          <div><div className="landing-stat-num">&lt; 2 min</div><div className="landing-stat-label">Avg. setup time</div></div>
        </div>
      </div>

      {/* ─── HOW IT WORKS ─── */}
      <section id="how-it-works" className="landing-section landing-section-white">
        <div className="landing-section-inner">
          <div className="landing-section-label">How It Works</div>
          <h2 className="landing-section-title">Three simple steps</h2>
          <p className="landing-section-desc">Set up your wedding gallery in minutes. No tech skills needed.</p>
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
      <section className="landing-section landing-section-cream">
        <div className="landing-section-inner">
          <div className="landing-section-label">Where to Place Your QR</div>
          <h2 className="landing-section-title">Place it anywhere guests pause</h2>
          <p className="landing-section-desc">The more visible your QR code, the more photos you collect.</p>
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
      <section className="landing-section landing-section-white">
        <div className="landing-section-inner">
          <div className="landing-section-label">Why MemoirKita</div>
          <h2 className="landing-section-title">Designed for Malaysian weddings</h2>
          <p className="landing-section-desc">Simple, beautiful, and built for the way your guests actually use their phones.</p>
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

      {/* ─── TESTIMONIALS ─── */}
      <section className="landing-section landing-section-pink">
        <div className="landing-section-inner">
          <div className="landing-section-label">Loved by Couples</div>
          <h2 className="landing-section-title">Pilihan pasangan Malaysia</h2>
          <p className="landing-section-desc">Real couples, real weddings, real reviews.</p>
          <div className="testimonial-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="testimonial-stars">{'★'.repeat(5)}</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.author[0]}</div>
                  <div>
                    <div className="testimonial-name">{t.author}</div>
                    <div className="testimonial-event">{t.event}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRICING ─── */}
      <section className="landing-section landing-section-white">
        <div className="landing-section-inner">
          <div className="landing-section-label">Simple Pricing</div>
          <h2 className="landing-section-title">Choose your plan</h2>
          <p className="landing-section-desc">Start free, upgrade when you need more. No hidden fees.</p>
          <div className="pricing-grid">
            {pricingData.map((p, i) => (
              <div key={i} className={`pricing-card ${p.badge === 'Popular' ? 'featured' : ''}`}>
                {p.badge && <div className="pricing-badge">{p.badge}</div>}
                <div className="pricing-name">{p.name}</div>
                <div className="pricing-price">{p.price} <span>/event</span></div>
                {p.original && <div className="pricing-original"><s>{p.original}</s> /event</div>}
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
      <section className="landing-section landing-section-cream">
        <div className="landing-section-inner">
          <div className="landing-section-label">FAQ</div>
          <h2 className="landing-section-title">Soalan biasa</h2>
          <p className="landing-section-desc">Everything you need to know about MemoirKita.</p>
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
          <h2>Ready to create your gallery?</h2>
          <p>Set up your wedding guestbook in under 2 minutes. Your guests will love it.</p>
          <button className="btn" onClick={() => navigate('/g/demo')}>Create Free Gallery</button>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="landing-footer">
        <div className="landing-footer-inner">
          <div>
            <div className="landing-footer-brand">MemoirKita</div>
            <p className="landing-footer-desc">Live wedding gallery for Malaysian couples. Every guest. Every smile. Every moment.</p>
            <div className="landing-footer-social">
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="TikTok">🎵</a>
            </div>
          </div>
          <div className="landing-footer-col">
            <h4>Product</h4>
            <a href="#how-it-works">How it Works</a>
            <a href="#">Pricing</a>
            <a href="#">Demo Gallery</a>
            <a href="#">FAQ</a>
          </div>
          <div className="landing-footer-col">
            <h4>Company</h4>
            <a href="#">About</a>
            <a href="#">Blog</a>
            <a href="#">Contact</a>
            <a href="#">Privacy</a>
          </div>
          <div className="landing-footer-col">
            <h4>Support</h4>
            <a href="#">Help Centre</a>
            <a href="#">Terms of Use</a>
            <a href="#">Refund Policy</a>
          </div>
        </div>
        <div className="landing-footer-bottom">
          <span>© 2026 MemoirKita. Made in Malaysia 🇲🇾</span>
          <span>English · Bahasa Melayu</span>
        </div>
      </footer>

    </div>
  )
}
