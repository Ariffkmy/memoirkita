import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { supabase } from '../supabaseClient'
import { isAdmin } from '../adminConfig'

export default function Navbar({ session }) {
  const { t, lang, setLang } = useLang()

  return (
    <nav className="nav">
      <Link to="/" className="nav-brand">{t('brand')}</Link>
      <div className="nav-links">
        <div className="lang-toggle">
          <button className={`lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>EN</button>
          <button className={`lang-btn ${lang === 'ms' ? 'active' : ''}`} onClick={() => setLang('ms')}>MY</button>
        </div>
        {session ? (
          <>
            {isAdmin(session) && <Link to="/admin">{t('admin')}</Link>}
            <Link to="/dashboard">{t('dashboard')}</Link>
            <button className="btn btn-sm btn-ghost" onClick={() => supabase.auth.signOut()}>{t('logout')}</button>
          </>
        ) : (
          <Link to="/dashboard">{t('login')}</Link>
        )}
      </div>
    </nav>
  )
}
