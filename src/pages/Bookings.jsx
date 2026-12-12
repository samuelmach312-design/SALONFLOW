import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

export default function Bookings() {
  const [bookings, setBookings] = useState([])
  const [clients, setClients] = useState([])
  const [form, setForm] = useState({ client_id: '', service: 'Braiding', booking_date: new Date().toISOString().slice(0, 10), booking_time: '10:00', price: '', notes: '' })
  const [loading, setLoading] = useState(true)

  async function load() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { data: c } = await supabase.from('clients').select('*').eq('user_id', user.id).order('full_name')
    setClients(c || [])
    const { data: b } = await supabase.from('bookings').select('*, clients(full_name, phone)').eq('user_id', user.id).order('booking_date', { ascending: false })
    setBookings(b || [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  async function addBooking(e) {
    e.preventDefault()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return alert('Login first')
    if (!form.client_id) return alert('Choose client')
    const { error } = await supabase.from('bookings').insert([{
      user_id: user.id,
      client_id: form.client_id,
      service: form.service,
      booking_date: form.booking_date,
      booking_time: form.booking_time,
      price: Number(form.price) || 0,
      notes: form.notes,
      status: 'confirmed'
    }])
    if (error) return alert(error.message)
    setForm({ ...form, price: '', notes: '' })
    load()
  }

  async function deleteBooking(id) {
    if (!confirm('Delete this booking?')) return
    await supabase.from('bookings').delete().eq('id', id)
    load()
  }

  function sendWhatsApp(b) {
    const phone = b.clients?.phone?.replace(/\D/g, '')
    if (!phone) return alert('Client has no phone number')
    const msg = `Hi ${b.clients?.full_name}, this is a reminder from SalonFlow 💈\n\nYour booking: ${b.service}\nDate: ${b.booking_date}\nTime: ${b.booking_time || 'Not set'}\nPrice: Ksh ${(b.price || 0).toLocaleString()}\n\nSee you then!`
    window.open(`https://wa.me/254${phone.slice(-9)}?text=${encodeURIComponent(msg)}`, '_blank')
  }

  if (loading) return <div>Loading bookings...</div>

  return (
    <div>
      <h1>📅 Bookings</h1>

      <form onSubmit={addBooking} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
        <select value={form.client_id} onChange={e => setForm({ ...form, client_id: e.target.value })} required>
          <option value="">Select Client</option>
          {clients.map(c => <option key={c.id} value={c.id}>{c.full_name} - {c.phone || ''}</option>)}
        </select>

        <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}>
          <option>Braiding</option>
          <option>Haircut</option>
          <option>Manicure</option>
          <option>Pedicure</option>
          <option>Facial</option>
          <option>Dye / Colour</option>
          <option>Weaving</option>
          <option>Other</option>
        </select>

        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: 12, color: '#64748b' }}>Date</label>
            <input type="date" value={form.booking_date} onChange={e => setForm({ ...form, booking_date: e.target.value })} required style={{ width: '100%' }} />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: 12, color: '#64748b' }}>Time</label>
            <input type="time" value={form.booking_time} onChange={e => setForm({ ...form, booking_time: e.target.value })} required style={{ width: '100%' }} />
          </div>
        </div>

        <input type="number" placeholder="Price Ksh" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
        <input placeholder="Notes (optional)" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
        <button type="submit" style={{ padding: '12px', background: '#ec4899', color: 'white', border: 'none', borderRadius: 10, fontWeight: 700 }}>+ Add Booking</button>
      </form>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
        {bookings.length === 0 && <div className="card">No bookings yet. Add one above.</div>}
        {bookings.map(b => (
          <div key={b.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <b>{b.clients?.full_name || 'Client'}</b>
              <b>Ksh {(b.price || 0).toLocaleString()}</b>
            </div>
            <p style={{ color: '#64748b', marginTop: 4 }}>{b.service}</p>
            <p style={{ marginTop: 4 }}>📅 {b.booking_date} &nbsp; 🕐 {b.booking_time || 'No time set'}</p>
            {b.notes && <p style={{ marginTop: 4, fontSize: 13 }}>{b.notes}</p>}
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <button onClick={() => sendWhatsApp(b)} style={{ flex: 1, padding: '8px', background: '#25D366', color: 'white', border: 'none', borderRadius: 8 }}>💬 WhatsApp Reminder</button>
              <button onClick={() => deleteBooking(b.id)} style={{ padding: '8px 12px', background: '#fee2e2', color: '#ef4444', border: 'none', borderRadius: 8 }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}