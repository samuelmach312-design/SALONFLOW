import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
export default function Profile() {
  const [user, setUser] = useState(null)
  const [clients, setClients] = useState([])
  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      if (!user) return
      const { data } = await supabase.from('clients').select('*').eq('user_id', user.id)
      setClients(data || [])
    }
    load()
  }, [])
  async function logout() { await supabase.auth.signOut(); window.location.href = '/' }
  return (
    <div>
      <h1>👤 Profile</h1>
      <div className="card" style={{ marginTop: 16, textAlign: 'center' }}>
        <div style={{ width: 80, height: 80, background: '#ec4899', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, color: 'white', margin: '0 auto 12px', fontWeight: 800 }}>S</div>
        <h2>{user?.email}</h2>
        <p style={{ color: '#64748b', marginTop: 6 }}>Salon Owner • SalonFlow</p>
        <p style={{ marginTop: 10 }}>👥 Clients: <b>{clients.length}</b></p>
      </div>
      <div className="card" style={{ marginTop: 12 }}>
        <p>📧 Email: {user?.email}</p>
        <p style={{ marginTop: 8 }}>📅 Joined: {user?.created_at?.slice(0, 10)}</p>
        <p style={{ marginTop: 8 }}>💬 Support: 0748440035</p>
        <p style={{ marginTop: 8 }}>💳 Till: 6880156</p>
      </div>
      <button onClick={logout} style={{ marginTop: 16, width: '100%', padding: '14px', background: '#ef4444', color: 'white', border: 'none', borderRadius: 12, fontWeight: 700 }}>Logout</button>
    </div>
  )
}