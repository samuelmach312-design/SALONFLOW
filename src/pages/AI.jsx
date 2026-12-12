import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
export default function AI() {
  const [bookings, setBookings] = useState([])
  const [payments, setPayments] = useState([])
  const [clients, setClients] = useState([])
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('Ask me: How much did I make today? Who is my best stylist? How many bookings this week?')
  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data: b } = await supabase.from('bookings').select('*, clients(full_name)').eq('user_id', user.id)
      const { data: p } = await supabase.from('salon_payments').select('*').eq('user_id', user.id)
      const { data: c } = await supabase.from('clients').select('*').eq('user_id', user.id)
      setBookings(b || []); setPayments(p || []); setClients(c || [])
    }
    load()
  }, [])
  function ask(e) {
    e.preventDefault()
    const q = question.toLowerCase()
    const today = new Date().toISOString().slice(0, 10)
    if (q.includes('today') && (q.includes('make') || q.includes('sales') || q.includes('earn'))) {
      const total = (payments || []).filter(p => new Date(p.created_at).toISOString().slice(0, 10) === today).reduce((s, p) => s + (p.amount || 0), 0)
      setAnswer(`Today (${today}) you made Ksh ${total.toLocaleString()} from ${(payments || []).filter(p => new Date(p.created_at).toISOString().slice(0, 10) === today).length} payments.`)
    } else if (q.includes('best stylist') || q.includes('top stylist')) {
      const by = {}
      ;(bookings || []).forEach(b => { const n = b.stylist || 'Unknown'; by[n] = (by[n] || 0) + (b.price || 0) })
      const top = Object.entries(by).sort((a, b) => b[1] - a[1])[0]
      setAnswer(top ? `Your best stylist is ${top[0]} with Ksh ${top[1].toLocaleString()} in total sales from ${(bookings || []).filter(b => b.stylist === top[0]).length} bookings.` : 'No bookings yet.')
    } else if (q.includes('how many') && q.includes('booking')) {
      setAnswer(`You have ${(bookings || []).length} total bookings. Today you have ${(bookings || []).filter(b => b.booking_date === today).length} bookings.`)
    } else if (q.includes('best client') || q.includes('top client')) {
      const by = {}
      ;(bookings || []).forEach(b => { const n = b.clients?.full_name || 'Unknown'; by[n] = (by[n] || 0) + 1 })
      const top = Object.entries(by).sort((a, b) => b[1] - a[1])[0]
      setAnswer(top ? `Your best client is ${top[0]} with ${top[1]} bookings.` : 'No clients yet.')
    } else if (q.includes('total') && (q.includes('sales') || q.includes('made') || q.includes('earn'))) {
      const total = (payments || []).reduce((s, p) => s + (p.amount || 0), 0)
      setAnswer(`In total you have made Ksh ${total.toLocaleString()} from ${(payments || []).length} payments.`)
    } else {
      setAnswer('I can answer: How much did I make today? Who is my best stylist? How many bookings this week? Who is my best client? What is my total sales?')
    }
    setQuestion('')
  }
  return (
    <div>
      <h1>🤖 SalonFlow AI Assistant</h1>
      <p style={{ color: '#64748b' }}>Ask about your salon business - I read your real bookings & payments.</p>
      <div className="card" style={{ marginTop: 16, background: '#fdf2f8' }}>
        <p style={{ fontSize: 16, lineHeight: 1.6 }}>{answer}</p>
      </div>
      <form onSubmit={ask} style={{ display: 'flex', gap: 10, marginTop: 16 }}>
        <input className="input" placeholder="Ask: How much did I make today?" value={question} onChange={e => setQuestion(e.target.value)} required />
        <button className="btn-primary">Ask AI</button>
      </form>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
        {['How much did I make today?', 'Who is my best stylist?', 'Who is my best client?', 'What is my total sales?'].map(q => (
          <button key={q} onClick={() => { setQuestion(q); setAnswer('Click Ask AI'); }} style={{ background: 'white', border: '1px solid #e2e8f0', padding: '8px 12px', borderRadius: 20, cursor: 'pointer', fontSize: 13 }}>{q}</button>
        ))}
      </div>
    </div>
  )
}