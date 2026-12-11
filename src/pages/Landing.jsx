import { Link } from 'react-router-dom'
export default function Landing() {
  return (
    <div style={{ maxWidth: 600, margin: '60px auto', textAlign: 'center', padding: 20 }}>
      <div style={{ width: 70, height: 70, background: '#ec4899', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 800, color: 'white', margin: '0 auto 20px' }}>S</div>
      <h1 style={{ fontSize: 32, fontWeight: 800 }}>SalonFlow</h1>
      <p style={{ color: '#64748b', margin: '12px 0 24px' }}>Bookings, clients, sales & staff for salons & barbershops. 30-day free trial.</p>
      <Link to="/login" style={{ display: 'inline-block', padding: '14px 28px', background: '#ec4899', color: 'white', borderRadius: 10, fontWeight: 700, textDecoration: 'none' }}>Login / Sign Up</Link>
      <p style={{ marginTop: 24, fontSize: 13, color: '#94a3b8' }}>Starter Ksh 999/mo • Growth Ksh 1,999/mo • Pro Ksh 3,999/mo</p>
    </div>
  )
}