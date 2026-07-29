import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import { useLang } from '../context/LangContext'
import Logo from './Logo'

export default function DashboardLogin({ onLogin }) {
  const { t } = useLang()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const authFn = isSignUp ? supabase.auth.signUp : supabase.auth.signInWithPassword

    const { data, error: authError } = await authFn({
      email,
      password,
      options: isSignUp ? {
        data: { slug: '', title: '', date: '', couple_name: email.split('@')[0] }
      } : {}
    })

    if (authError) {
      setError(t('errors.authFailed'))
      setLoading(false)
      return
    }

    if (data?.session) {
      onLogin(data.session)
      navigate('/dashboard')
    } else if (isSignUp) {
      setError('Check your email to confirm sign up')
    }
    setLoading(false)
  }

  return (
    <div className="page-center">
      <div className="login-wrap">
        <Logo height={68} style={{ margin: '0 auto 4px' }} />
        <div className="sub">{isSignUp ? t('signUp') : t('login')}</div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t('email')}</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>{t('password')}</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
          </div>

          {error && <div className="error" style={{ fontSize: 13, marginBottom: 12 }}>{error}</div>}

          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? t('loading') : (isSignUp ? t('signUp') : t('signIn'))}
          </button>
        </form>

        <p style={{ marginTop: 16, fontSize: 13, color: 'var(--ink-faint)' }}>
          {isSignUp ? t('signIn') : t('signUp')}
          <button className="btn btn-sm btn-ghost" style={{ marginLeft: 4 }} onClick={() => setIsSignUp(!isSignUp)}>
            {isSignUp ? t('signIn') : t('signUp')}
          </button>
        </p>
      </div>
    </div>
  )
}
