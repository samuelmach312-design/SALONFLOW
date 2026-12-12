import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
export default function Notifications() {
  const [items, setItems] = useState([])
  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data: bookings } = await supabase.from('bookings').select('*, clients(full_name)').eq('user_id', user.id)
      const today = new Date().toISOString().slice(0, 10)
      const list = []
      ;(bookings || []).filter(b => b.booking_date === today).forEach(b => list.push({ id: b.id, text: `💈 Today: ${b.clients?.full_name || 'Client'} - ${b.service} at ${b.booking_time || ''}`, time: 'Today' }))
      ;(bookings || []).slice(0, 5).forEach(b => list.push({ id: 'b' + b.id, text: `📅 Booking: ${b.clients?.full_name || 'Client'} - ${b.service} - Ksh ${(b.price || 0).toLocaleString()}`, time: b.booking_date }))
      if (list.length === 0) list.push({ id: 'none', text: '🎉 No bookings today. No alerts.', time: 'Now' })
      setItems(list)
    }
    load()
  }, [])
  return (
    <div>
      <h1>🔔 Notifications</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
        {items.map(n => (
          <div key={n.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>{n.text}</span><span style={{ color: '#94a3b8', fontSize: 12 }}>{n.time}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
