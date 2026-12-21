import { useEffect, useState } from 'react'
import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom'
import { supabase } from '../../lib/supabase.js'
import AdminLogin from './AdminLogin.jsx'
import FishList from './FishList.jsx'
import FishForm from './FishForm.jsx'
import Settings from './Settings.jsx'
import '../../admin.css'

export default function AdminApp() {
  const [state, setState] = useState({ status: 'checking' })

  useEffect(() => {
    const check = async (session) => {
      if (!session) return setState({ status: 'out' })
      // The database decides who is admin; a logged-in non-admin gets nothing editable.
      const { data, error } = await supabase.rpc('is_admin')
      setState(error || !data ? { status: 'denied', email: session.user.email } : { status: 'in', email: session.user.email })
    }
    supabase.auth.getSession().then(({ data }) => check(data.session))
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => { setTimeout(() => check(session)) })
    return () => sub.subscription.unsubscribe()
  }, [])

  const logout = () => supabase.auth.signOut()

  if (state.status === 'checking') return <p className="admin-wrap">Checking your login…</p>
  if (state.status === 'out') return <AdminLogin />
  if (state.status === 'denied') {
    return (
      <div className="admin-wrap narrow">
        <h1>No admin access</h1>
        <p>{state.email} is not the admin account for this site. Log out and use the admin email.</p>
        <button className="a-btn" onClick={logout}>Log out</button>
      </div>
    )
  }

  return (
    <div className="admin">
      <header className="admin-bar">
        <Link to="/admin" className="admin-brand">Admin</Link>
        <nav>
          <NavLink to="/admin" end>Fish</NavLink>
          <NavLink to="/admin/settings">Site text and contact</NavLink>
          <a href="/" target="_blank" rel="noreferrer">View site</a>
        </nav>
        <button className="a-btn ghost" onClick={logout}>Log out</button>
      </header>
      <div className="admin-wrap">
        <Routes>
          <Route index element={<FishList />} />
          <Route path="fish/new" element={<FishForm />} />
          <Route path="fish/:id" element={<FishForm />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </div>
    </div>
  )
}
