import { Link, useLocation } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { supabase } from '../supabaseClient'
import { isAdmin } from '../adminConfig'
import Logo from './Logo'

const marketingLinks = [
  { href: '#how-it-works', label: 'Cara Ia Berfungsi' },
  { href: '#qr', label: 'Kod QR' },
  { href: '#features', label: 'Ciri-ciri' },
  { href: '#pricing', label: 'Harga' },
  { href: '#faq', label: 'Soalan Lazim' },
]

export default function Navbar({ session }) {
  const { t } = useLang()
  const { pathname } = useLocation()
  const isLanding = pathname === '/'

  function scrollTo(e, href) {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="nav-bar">
      <nav className={`nav ${isLanding ? 'nav-wide' : ''}`}>
        <Link to="/" className="nav-brand"><Logo height={40} /></Link>

        {isLanding && (
          <div className="nav-marketing">
            {marketingLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => scrollTo(e, l.href)}>{l.label}</a>
            ))}
          </div>
        )}

        <div className="nav-links">
          {session && (
            <>
              {isAdmin(session) && <Link to="/admin">{t('admin')}</Link>}
              <Link to="/dashboard">{t('dashboard')}</Link>
              <button className="btn btn-sm btn-ghost" onClick={() => supabase.auth.signOut()}>{t('logout')}</button>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
