import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
export default function Bookings() {
  const [clients, setClients] = useState([])
  const [bookings, setBookings] = useState([])
  const [form, setForm] = useState({ client_id: '', service: 'Braiding', stylist: '', price: '', booking_date: new Date().toISOString().slice(0,10) })
  async function load() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { data: c } = await supabase.from('clients').select('*').eq('user_id', user.id)
    const { data: b } = await supabase.from('bookings').select('*, clients(full_name, phone)').eq('user_id', user.id).order('booking_date', { ascending: false })
    setClients(c || []); setBookings(b || [])
  }
  useEffect(() => { load() }, [])
  async function add(e) {
    e.preventDefault()
    const { data: { user } } = await supabase.auth.getUser()
    const { error } = await supabase.from('bookings').insert([{ ...form, price: parseInt(form.price), user_id: user.id }])
    if (error) alert(error.message); else { setForm({ ...form, price: '', stylist: '' }); load() }
  }
  async function del(id, name) {
    if (!confirm(`Delete booking for ${name}?`)) return
    await supabase.from('bookings').delete().eq('id', id); load()
  }
  function whatsappReminder(b) {
    const phone = (b.clients?.phone || '').replace(/^0/, '254')
    const msg = `Hi ${b.clients?.full_name}, reminder: your ${b.service} appointment with ${b.stylist} is on ${b.booking_date} - SalonFlow`
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank')
  }
  return (
    <div>
      <h1>Bookings</h1>
      <div className="card">
        <h3>Add Booking</h3>
        <form onSubmit={add} style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
          <select className="input" style={{ maxWidth: 200 }} value={form.client_id} onChange={e => setForm({ ...form, client_id: e.target.value })} required><option value="">Select Client</option>{clients.map(c => <option key={c.id} value={c.id}>{c.full_name} - {c.phone}</option>)}</select>
          <select className="input" style={{ maxWidth: 180 }} value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}><option>Braiding</option><option>Dreadlocks</option><option>Haircut</option><option>Manicure</option><option>Pedicure</option><option>Makeup</option><option>Other</option></select>
          <input className="input" style={{ maxWidth: 180 }} placeholder="Stylist Name" value={form.stylist} onChange={e => setForm({ ...form, stylist: e.target.value })} required />
          <input className="input" style={{ maxWidth: 150 }} placeholder="Price" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
          <input className="input" style={{ maxWidth: 170 }} type="date" value={form.booking_date} onChange={e => setForm({ ...form, booking_date: e.target.value })} required />
          <button className="btn-primary">+ Add Booking</button>
        </form>
      </div>
      <h3>All Bookings ({bookings.length})</h3>
      {bookings.map(b => (
        <div key={b.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', padding: '14px 18px' }}>
          <div><b>{b.clients?.full_name}</b> • {b.service} • {b.stylist} • Ksh {b.price} • {b.booking_date}</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => whatsappReminder(b)} style={{ background: '#25D366', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 6, fontWeight: 600, cursor: 'pointer', fontSize: 13 }}>💬 WhatsApp Reminder</button>
            <button className="btn-danger" onClick={() => del(b.id, b.clients?.full_name)}>🗑 Delete</button>
          </div>
        </div>
      ))}
    </div>
  )
}