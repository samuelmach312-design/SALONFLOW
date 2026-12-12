import { Link } from 'react-router-dom'
export default function Landing() {
  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 20 }}>
      <div style={{ textAlign: 'center', padding: '50px 20px 30px' }}>
        <div style={{ width: 80, height: 80, background: '#ec4899', borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, fontWeight: 800, color: 'white', margin: '0 auto 20px', boxShadow: '0 10px 30px rgba(236,72,153,0.3)' }}>S</div>
        <h1 style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.2 }}>Run Your Salon<br />From Your Phone 📱</h1>
        <p style={{ color: '#64748b', margin: '16px auto 24px', maxWidth: 520, fontSize: 17 }}>Bookings, clients, sales & staff for salons & barbershops in Kenya. No more lost bookings in WhatsApp chats. No more notebook.</p>
        <p style={{ display: 'inline-block', background: '#fdf2f8', color: '#ec4899', padding: '8px 16px', borderRadius: 20, fontWeight: 700, fontSize: 14, marginBottom: 16 }}>✨ NEW: 🤖 AI Assistant - Ask "How much did I make today?"</p>
        <br />
        <Link to="/login" style={{ display: 'inline-block', padding: '16px 32px', background: '#ec4899', color: 'white', borderRadius: 12, fontWeight: 800, textDecoration: 'none', fontSize: 16 }}>Start Free Trial - 30 Days Free →</Link>
        <p style={{ marginTop: 12, fontSize: 13, color: '#94a3b8' }}>No card needed • Pay with M-Pesa Till 6880156</p>
      </div>

      <h2 style={{ textAlign: 'center', margin: '30px 0 20px' }}>Why Salons Choose SalonFlow</h2>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        <div className="card" style={{ flex: 1, minWidth: 240 }}><h3>💬 WhatsApp Reminders</h3><p style={{ color: '#64748b', marginTop: 8, fontSize: 14 }}>One tap sends reminder to client. Fewer no-shows, more money.</p></div>
        <div className="card" style={{ flex: 1, minWidth: 240 }}><h3>🤖 AI Assistant</h3><p style={{ color: '#64748b', marginTop: 8, fontSize: 14 }}>Ask your business anything - sales, best stylist, best client. AI answers from your real data.</p></div>
        <div className="card" style={{ flex: 1, minWidth: 240 }}><h3>💈 Stylist Commission</h3><p style={{ color: '#64748b', marginTop: 8, fontSize: 14 }}>Owner sets % - see exactly what each stylist earned. Pay staff in minutes.</p></div>
      </div>

      <h2 style={{ textAlign: 'center', margin: '30px 0 20px' }}>Pricing - M-Pesa Till 6880156</h2>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        <div className="card" style={{ flex: 1, minWidth: 240, textAlign: 'center' }}><h3>Starter</h3><p style={{ fontSize: 28, fontWeight: 800, margin: '10px 0' }}>Ksh 999<span style={{ fontSize: 14, color: '#64748b' }}>/mo</span></p><p style={{ color: '#64748b', fontSize: 14 }}>1 Salon • 50 Clients • Bookings + Payments</p></div>
        <div className="card" style={{ flex: 1, minWidth: 240, textAlign: 'center', border: '2px solid #ec4899' }}><h3>Growth ⭐ Most Popular</h3><p style={{ fontSize: 28, fontWeight: 800, margin: '10px 0' }}>Ksh 1,999<span style={{ fontSize: 14, color: '#64748b' }}>/mo</span></p><p style={{ color: '#64748b', fontSize: 14 }}>Unlimited Clients • AI Assistant • WhatsApp Reminders</p></div>
        <div className="card" style={{ flex: 1, minWidth: 240, textAlign: 'center' }}><h3>Pro</h3><p style={{ fontSize: 28, fontWeight: 800, margin: '10px 0' }}>Ksh 3,999<span style={{ fontSize: 14, color: '#64748b' }}>/mo</span></p><p style={{ color: '#64748b', fontSize: 14 }}>Multi-branch • Staff Commission • Priority Support</p></div>
      </div>

      <div style={{ textAlign: 'center', margin: '30px 0' }}>
        <a href="https://wa.me/254748440035?text=Hi, I want SalonFlow for my salon" target="_blank" rel="noreferrer" style={{ display: 'inline-block', padding: '14px 28px', background: '#25D366', color: 'white', borderRadius: 12, fontWeight: 800, textDecoration: 'none' }}>💬 WhatsApp Us: 0748440035</a>
        <p style={{ color: '#94a3b8', fontSize: 13, marginTop: 12 }}>Built in Kenya • For Kenyan Salons & Barbershops</p>
      </div>
    </div>
  )
}