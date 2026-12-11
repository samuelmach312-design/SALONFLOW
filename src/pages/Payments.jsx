import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
export default function Payments() {
  const [bookings, setBookings] = useState([])
  const [payments, setPayments] = useState([])
  const [form, setForm] = useState({ booking_id: '', amount: '', mpesa_code: '' })
  async function load() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { data: b } = await supabase.from('bookings').select('*, clients(full_name)').eq('user_id', user.id)
    const { data: p } = await supabase.from('salon_payments').select('*, bookings(service, clients(full_name))').eq('user_id', user.id).order('created_at', { ascending: false })
    setBookings(b || []); setPayments(p || [])
  }
  useEffect(() => { load() }, [])
  async function add(e) {
    e.preventDefault()
    const { data: { user } } = await supabase.auth.getUser()
    const { error } = await supabase.from('salon_payments').insert([{ ...form, amount: parseInt(form.amount), user_id: user.id }])
    if (error) alert(error.message); else { setForm({ booking_id: '', amount: '', mpesa_code: '' }); load() }
  }
  return (
    <div>
      <h1>Payments</h1>
      <div className="card">
        <h3>Record Payment</h3>
        <form onSubmit={add} style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
          <select className="input" style={{ maxWidth: 280 }} value={form.booking_id} onChange={e => setForm({ ...form, booking_id: e.target.value })} required><option value="">Select Booking</option>{bookings.map(b => <option key={b.id} value={b.id}>{b.clients?.full_name} - {b.service} - Ksh {b.price}</option>)}</select>
          <input className="input" style={{ maxWidth: 150 }} placeholder="Amount" type="number" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} required />
          <input className="input" style={{ maxWidth: 180 }} placeholder="M-Pesa Code" value={form.mpesa_code} onChange={e => setForm({ ...form, mpesa_code: e.target.value })} />
          <button className="btn-primary">Save Payment</button>
        </form>
      </div>
      <h3>Recent Payments</h3>
      {payments.map(p => (
        <div key={p.id} className="card" style={{ padding: '14px 18px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <span>{p.bookings?.clients?.full_name} - {p.bookings?.service} - Ksh {p.amount} - {p.mpesa_code || 'Cash'}</span>
          <span style={{ color: '#64748b', fontSize: 13 }}>{new Date(p.created_at).toLocaleDateString()}</span>
        </div>
      ))}
    </div>
  )
}