import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import { supabase } from './supabaseClient'
import Preloader from './components/Preloader'
import InstallButton from './components/InstallButton'
import Dashboard from './pages/Dashboard'
import Bookings from './pages/Bookings'
import Clients from './pages/Clients'
import Payments from './pages/Payments'
import Pay from './pages/Pay'
import AI from './pages/AI'
import Login from './pages/Login'
import Landing from './pages/Landing'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showSplash, setShowSplash] = useState(true)
  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1800)
    supabase.auth.getSession().then(({ data }) => { setUser(data.session?.user ?? null); setLoading(false) })
    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => setUser(session?.user ?? null))
    return () => { clearTimeout(timer); listener.subscription.unsubscribe() }
  }, [])
  if (loading || showSplash) return <Preloader />
  if (!user) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    )
  }
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', minHeight: '100vh', flexDirection: 'column' }}>
        <nav style={{ background: '#ec4899', padding: '14px 20px', display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ color: 'white', fontWeight: 800, fontSize: 20 }}>SalonFlow</span>
          <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link>
          <Link to="/bookings" style={{ color: 'white', textDecoration: 'none' }}>Bookings</Link>
          <Link to="/clients" style={{ color: 'white', textDecoration: 'none' }}>Clients</Link>
          <Link to="/payments" style={{ color: 'white', textDecoration: 'none' }}>Payments</Link>
          <Link to="/pay" style={{ color: 'white', textDecoration: 'none' }}>Pay</Link>
          <Link to="/ai" style={{ color: 'white', textDecoration: 'none' }}>🤖 AI Assistant</Link>
          <button onClick={() => supabase.auth.signOut()} style={{ marginLeft: 'auto', background: 'white', color: '#ec4899', border: 'none', padding: '8px 14px', borderRadius: 6, fontWeight: 700, cursor: 'pointer' }}>Logout</button>
        </nav>
        <div style={{ padding: 20, maxWidth: 900, width: '100%', margin: '0 auto', flex: 1 }}>
          <InstallButton />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/bookings" element={<Bookings />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/pay" element={<Pay />} />
            <Route path="/ai" element={<AI />} />
            <Route path="/login" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}
export default App