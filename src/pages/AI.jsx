import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
export default function AI() {
  const [bookings, setBookings] = useState([])
  const [payments, setPayments] = useState([])
  const [question, setQuestion] = useState('')
  const [chat, setChat] = useState([{ role: 'ai', text: 'Sasa! Mimi ni SalonFlow AI 🤖 Uliza chochote kuhusu salon yako - kwa English, Kiswahili, ama Sheng. Eg: "Nime-make pesa ngapi leo?" / "Who is my best stylist?" / "Nipe advice ya ku-grow salon yangu"' }])
  const [loading, setLoading] = useState(false)
  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data: b } = await supabase.from('bookings').select('*, clients(full_name)').eq('user_id', user.id)
      const { data: p } = await supabase.from('salon_payments').select('*').eq('user_id', user.id)
      setBookings(b || []); setPayments(p || [])
    }
    load()
  }, [])
  async function ask(e) {
    e.preventDefault()
    if (!question.trim()) return
    const userQ = question
    setChat(prev => [...prev, { role: 'user', text: userQ }])
    setQuestion('')
    setLoading(true)
    try {
      const today = new Date().toISOString().slice(0, 10)
      const todaySales = (payments || []).filter(p => new Date(p.created_at).toISOString().slice(0, 10) === today).reduce((s, p) => s + (p.amount || 0), 0)
      const totalSales = (payments || []).reduce((s, p) => s + (p.amount || 0), 0)
      const byStylist = {}
      ;(bookings || []).forEach(b => { const n = b.stylist || 'Unknown'; byStylist[n] = (byStylist[n] || 0) + (b.price || 0) })
      const summary = `Salon data: Today ${today} sales Ksh ${todaySales}, Total sales Ksh ${totalSales}, Total bookings ${bookings.length}, Bookings today ${(bookings || []).filter(b => b.booking_date === today).length}, Stylists: ${JSON.stringify(byStylist)}, Recent: ${JSON.stringify((bookings || []).slice(0, 10).map(b => ({ client: b.clients?.full_name, service: b.service, stylist: b.stylist, price: b.price, date: b.booking_date })))}`
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY
      if (!apiKey) {
        setChat(prev => [...prev, { role: 'ai', text: `Leo ume-make Ksh ${todaySales.toLocaleString()}, total Ksh ${totalSales.toLocaleString()}. Add Gemini key in .env` }])
        setLoading(false)
        return
      }
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: `You are SalonFlow AI, a friendly salon business assistant for Kenyan salons in Chuka, Kangema, Nairobi.

LANGUAGE RULE - VERY IMPORTANT:
- If user writes in Kiswahili, answer in Kiswahili.
- If user writes in Sheng (e.g. "nime-make", "maze", "noma"), answer in Sheng.
- If user writes in English, answer in English.
- If user mixes, answer in same mix.
- Never switch language unless user switches.

Keep answers short, fun, helpful, with real numbers from data below.
Use this real salon data to answer: ${summary}

User question: ${userQ}` }] }] })
      })
      const data = await res.json()
      const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text || `DEBUG Error: ${JSON.stringify(data?.error || data).slice(0, 400)}`
      setChat(prev => [...prev, { role: 'ai', text: aiText }])
    } catch (err) {
      setChat(prev => [...prev, { role: 'ai', text: `DEBUG Fetch Error: ${err.message}` }])
    }
    setLoading(false)
  }
  return (
    <div>
      <h1>🤖 SalonFlow AI - Sheng / Swahili / English</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
        {chat.map((m, i) => (
          <div key={i} style={{ alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start', background: m.role === 'user' ? '#ec4899' : 'white', color: m.role === 'user' ? 'white' : '#1e293b', padding: '12px 16px', borderRadius: 16, maxWidth: '85%', lineHeight: 1.5, boxShadow: '0 1px 3px rgba(0,0,0,0.08)', whiteSpace: 'pre-wrap' }}>{m.text}</div>
        ))}
        {loading && <div style={{ color: '#64748b' }}>AI inatype... ⏳</div>}
      </div>
      <form onSubmit={ask} style={{ display: 'flex', gap: 10, marginTop: 16 }}>
        <input className="input" placeholder="Uliza: Nime-make pesa ngapi leo? / Who is my best stylist?" value={question} onChange={e => setQuestion(e.target.value)} required />
        <button className="btn-primary">Send</button>
      </form>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
        {['Nime-make pesa ngapi leo?', 'Who is my best stylist?', 'Niko na booking ngapi leo?', 'Nipe advice ya ku-grow salon yangu'].map(q => (
          <button key={q} onClick={() => setQuestion(q)} style={{ background: 'white', border: '1px solid #e2e8f0', padding: '8px 12px', borderRadius: 20, cursor: 'pointer', fontSize: 13 }}>{q}</button>
        ))}
      </div>
    </div>
  )
}