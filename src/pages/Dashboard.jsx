import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
export default function Dashboard() {
  const [bookings, setBookings] = useState([])
  const [payments, setPayments] = useState([])
  const [allBookings, setAllBookings] = useState([])
  const [commissionRate, setCommissionRate] = useState(() => parseInt(localStorage.getItem('salonflow_commission') || '40'))
  const today = new Date().toISOString().slice(0, 10)
  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data: b } = await supabase.from('bookings').select('*, clients(full_name, phone)').eq('user_id', user.id).eq('booking_date', today)
      const { data: ab } = await supabase.from('bookings').select('*').eq('user_id', user.id)
      const { data: p } = await supabase.from('salon_payments').select('*').eq('user_id', user.id)
      setBookings(b || []); setAllBookings(ab || []); setPayments(p || [])
    }
    load()
  }, [])
  function changeRate(v) {
    const n = parseInt(v) || 0
    setCommissionRate(n)
    localStorage.setItem('salonflow_commission', String(n))
  }
  const safeBookings = bookings || []
  const safePayments = payments || []
  const safeAll = allBookings || []
  const todaySales = safePayments.filter(p => new Date(p.created_at).toISOString().slice(0,10) === today).reduce((s, p) => s + (p.amount || 0), 0)
  const totalSales = safePayments.reduce((s, p) => s + (p.amount || 0), 0)
  const byStylist = {}
  safeAll.forEach(b => {
    const name = b.stylist || 'Unknown'
    if (!byStylist[name]) byStylist[name] = { sales: 0, jobs: 0 }
    byStylist[name].sales += b.price || 0
    byStylist[name].jobs += 1
  })
  return (
    <div>
      <h1>Dashboard - {today}</h1>
      <div style={{ display: 'flex', gap: 20, margin: '20px 0', flexWrap: 'wrap' }}>
        <div style={{ background: 'white', padding: 20, borderRadius: 10, flex: 1, minWidth: 140 }}><p>Today's Bookings</p><h2>{safeBookings.length}</h2></div>
        <div style={{ background: 'white', padding: 20, borderRadius: 10, flex: 1, minWidth: 140 }}><p>Today's Sales</p><h2 style={{ color: 'green' }}>Ksh {todaySales.toLocaleString()}</h2></div>
        <div style={{ background: 'white', padding: 20, borderRadius: 10, flex: 1, minWidth: 140 }}><p>Total Sales</p><h2>Ksh {totalSales.toLocaleString()}</h2></div>
      </div>
      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <h3 style={{ margin: 0 }}>💈 Stylist Commission</h3>
        <label style={{ fontSize: 14, fontWeight: 700 }}>Owner sets %:</label>
        <input type="number" min="0" max="100" value={commissionRate} onChange={e => changeRate(e.target.value)} style={{ width: 70, padding: '8px 10px', border: '1px solid #e2e8f0', borderRadius: 8, fontWeight: 800, textAlign: 'center' }} />
        <span style={{ fontWeight: 800 }}>% </span>
        <span style={{ fontSize: 13, color: '#64748b' }}>Saved automatically - each stylist gets this % of their sales</span>
      </div>
      {Object.keys(byStylist).length === 0 && <p style={{ color: '#64748b', marginTop: 8 }}>No bookings yet - add a booking to see commission.</p>}
      {Object.entries(byStylist).map(([name, d]) => (
        <div key={name} className="card" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', padding: '14px 18px' }}>
          <span><b>{name}</b> - {d.jobs} jobs - Sales Ksh {d.sales.toLocaleString()}</span>
          <span style={{ color: '#16a34a', fontWeight: 700 }}>Commission ({commissionRate}%): Ksh {Math.round(d.sales * commissionRate / 100).toLocaleString()}</span>
        </div>
      ))}
      <h3 style={{ marginTop: 20 }}>Today's Bookings</h3>
      {safeBookings.length === 0 && <p style={{ color: '#16a34a', marginTop: 10 }}>No bookings today yet. Add one in Bookings.</p>}
      {safeBookings.map(b => (
        <div key={b.id} style={{ background: 'white', padding: 15, margin: '10px 0', borderRadius: 8 }}>{b.clients?.full_name} - {b.service} - {b.stylist} - Ksh {b.price}</div>
      ))}
    </div>
  )
}