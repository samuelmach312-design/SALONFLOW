import { useState } from 'react'
import { supabase } from '../supabaseClient'
export default function Pay() {
  const [plan, setPlan] = useState('Starter')
  const [code, setCode] = useState('')
  const plans = { Starter: 999, Growth: 1999, Pro: 3999 }
  async function submit(e) {
    e.preventDefault()
    const { data: { user } } = await supabase.auth.getUser()
    const { error } = await supabase.from('subscriptions').insert([{ user_id: user.id, plan, status: 'pending', mpesa_code: code }])
    if (error) alert(error.message); else alert('Submitted! We will activate after verifying M-Pesa code.')
  }
  return (
    <div className="card" style={{ maxWidth: 500, margin: '0 auto' }}>
      <h1>Upgrade / Pay</h1>
      <p style={{ margin: '10px 0' }}>Pay to Till <b>6880156</b> (Buy Goods - SalonFlow) - Amount Ksh {plans[plan]}</p>
      <select className="input" value={plan} onChange={e => setPlan(e.target.value)}><option>Starter</option><option>Growth</option><option>Pro</option></select>
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
        <input className="input" placeholder="M-Pesa Code e.g. QK12345678" value={code} onChange={e => setCode(e.target.value)} required />
        <button className="btn-primary">I Have Paid</button>
      </form>
      <p style={{ fontSize: 13, color: '#64748b', marginTop: 10 }}>Starter Ksh 999/mo • Growth Ksh 1,999/mo • Pro Ksh 3,999/mo</p>
    </div>
  )
}