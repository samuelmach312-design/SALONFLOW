import { useEffect, useState } from 'react'
export default function InstallButton() {
  const [deferred, setDeferred] = useState(null)
  useEffect(() => {
    const handler = (e) => { e.preventDefault(); setDeferred(e) }
    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])
  if (!deferred) return null
  return (
    <button onClick={async () => { deferred.prompt(); await deferred.userChoice; setDeferred(null) }} style={{ width: '100%', padding: '12px', background: '#ec4899', color: 'white', border: 'none', borderRadius: 8, fontWeight: 700, cursor: 'pointer', marginTop: 10 }}>📲 Install SalonFlow App</button>
  )
}