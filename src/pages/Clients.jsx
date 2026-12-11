import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
export default function Clients() {
  const [clients, setClients] = useState([])
  const [bookings, setBookings] = useState([])
  const [search, setSearch] = useState('')
  const [form, setForm] = useState({ full_name: '', phone: '' })
  async function load() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { data: c } = await supabase.from('clients').select('*').eq('user_id', user.id).order('created_at', { ascending: false })
    const { data: b } = await supabase.from('bookings').select('client_id').eq('user_id', user.id)
    setClients(c || []); setBookings(b || [])
  }
  useEffect(() => { load() }, [])
  async function add(e) {
    e.preventDefault()
    const { data: { user } } = await supabase.auth.getUser()
    const { error } = await supabase.from('clients').insert([{ ...form, user_id: user.id }])
    if (error) alert(error.message); else { setForm({ full_name: '', phone: '' }); load() }
  }
  async function del(id, name) {
    if (!confirm(`Delete client ${name} and all their bookings?`)) return
    const { data: bks } = await supabase.from('bookings').select('id').eq('client_id', id)
    const bookingIds = (bks || []).map(b => b.id)
    if (bookingIds.length > 0) await supabase.from('salon_payments').delete().in('booking_id', bookingIds)
    await supabase.from('bookings').delete().eq('client_id', id)
    await supabase.from('clients').delete().eq('id', id)
    load()
  }
  function visitsFor(clientId) { return (bookings || []).filter(b => b.client_id === clientId).length }
  const safeClients = clients || []
  const filtered = safeClients.filter(c => (c.full_name || '').toLowerCase().includes(search.toLowerCase()) || (c.phone || '').includes(search))
  return (
    <div>
      <h1>Clients</h1>
      <div className="card">
        <h3>Add Client</h3>
        <form onSubmit={add} style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
          <input className="input" style={{ maxWidth: 220 }} placeholder="Full Name" value={form.full_name} onChange={e => setForm({ ...form, full_name: e.target.value })} required />
          <input className="input" style={{ maxWidth: 200 }} placeholder="Phone 0712345678" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
          <button className="btn-primary">+ Add Client</button>
        </form>
      </div>
      <input className="input" placeholder="🔍 Search client by name or phone..." value={search} onChange={e => setSearch(e.target.value)} style={{ marginBottom: 10 }} />
      <h3>All Clients ({filtered.length}) - Loyalty: 5 visits = FREE treat</h3>
      {filtered.map(c => {
        const visits = visitsFor(c.id)
        const left = Math.max(0, 5 - visits)
        const isFree = visits >= 5
        return (
          <div key={c.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', padding: '14px 18px' }}>
            <div>
              <div><b>{c.full_name}</b> • {c.phone}</div>
              <div style={{ marginTop: 6, fontSize: 13, color: isFree ? '#16a34a' : '#64748b', fontWeight: 700 }}>
                {isFree ? '🎉 FREE TREAT UNLOCKED - 5+ visits!' : `⭐ Loyalty: ${visits}/5 visits - ${left} left for FREE treat`}
              </div>
              <div style={{ background: '#f1f5f9', height: 8, borderRadius: 4, marginTop: 6, width: 180 }}>
                <div style={{ background: '#ec4899', height: 8, borderRadius: 4, width: `${Math.min(100, (visits / 5) * 100)}%` }}></div>
              </div>
            </div>
            <button className="btn-danger" onClick={() => del(c.id, c.full_name)}>🗑 Delete Client</button>
          </div>
        )
      })}
    </div>
  )
}