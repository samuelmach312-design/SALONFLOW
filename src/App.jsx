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
import BottomNav from './components/BottomNav'
import Profile from './pages/Profile'
import Notifications from './pages/Notifications'
import More from './pages/More'

function TopBar() {
  return (
    <div style={{ width: '100%', background: '#500724', color: 'white', padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 90 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 36, height: 36, background: '#ec4899', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 800 }}>S</div>
        <div><div style={{ fontSize: 18, fontWeight: 800, lineHeight: 1 }}>SalonFlow</div><div style={{ fontSize: 11, color: '#fbcfe8' }}>Salon Suite</div></div>
      </div>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        <Link to="/notifications" style={{ fontSize: 22, textDecoration: 'none' }}>🔔</Link>
        <Link to="/profile" style={{ fontSize: 22, textDecoration: 'none' }}>👤</Link>
      </div>
    </div>
  )
}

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
        <TopBar />
        <div style={{ padding: 16, paddingBottom: 90, maxWidth: 1100, width: '100%', margin: '0 auto', flex: 1 }}>
          <InstallButton />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/bookings" element={<Bookings />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/pay" element={<Pay />} />
            <Route path="/ai" element={<AI />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/more" element={<More />} />
            <Route path="/login" element={<Navigate to="/" />} />
          </Routes>
        </div>
        <BottomNav />
      </div>
    </BrowserRouter>
  )
}
export default App