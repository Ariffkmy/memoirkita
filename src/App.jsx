import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { LangProvider } from './context/LangContext'
import { supabase } from './supabaseClient'
import { isAdmin } from './adminConfig'
import Navbar from './components/Navbar'
import SparkleCursor from './components/SparkleCursor'
import Landing from './components/Landing'
import SampleGallery from './components/SampleGallery'
import CreateGallery from './components/CreateGallery'
import GuestGallery from './components/GuestGallery'
import Dashboard from './components/Dashboard'
import DashboardLogin from './components/DashboardLogin'
import AdminDashboard from './components/AdminDashboard'

function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  if (loading) {
    return (
      <div className="page-center">
        <div className="loading">Loading...</div>
      </div>
    )
  }

  return (
    <LangProvider>
      <BrowserRouter>
        <SparkleCursor />
        <Navbar session={session} />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/contoh" element={<SampleGallery />} />
          <Route path="/cipta" element={<CreateGallery />} />
          <Route path="/g/:slug" element={<GuestGallery />} />
          <Route path="/demo" element={<GuestGallery />} />
          <Route
            path="/dashboard"
            element={session ? <Dashboard session={session} /> : <DashboardLogin onLogin={setSession} />}
          />
          <Route
            path="/login"
            element={<DashboardLogin onLogin={setSession} />}
          />
          <Route
            path="/admin"
            element={session && isAdmin(session) ? <AdminDashboard /> : <Navigate to="/login" replace />}
          />
        </Routes>
      </BrowserRouter>
    </LangProvider>
  )
}

export default App
