import { useState } from 'react'
import { supabase } from '../../lib/supabase.js'

export default function AdminLogin() {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    const form = new FormData(e.currentTarget)
    const { error } = await supabase.auth.signInWithPassword({ email: form.get('email'), password: form.get('password') })
    if (error) setError('That email and password do not match. Check them and try again.')
    setBusy(false)
  }

  return (
    <form className="admin-wrap narrow login" onSubmit={submit}>
      <h1>Admin login</h1>
      <label>Email<input name="email" type="email" autoComplete="username" required /></label>
      <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
      {error && <p className="a-error" role="alert">{error}</p>}
      <button className="a-btn primary" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
    </form>
  )
}
