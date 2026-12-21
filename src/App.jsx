import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { SiteProvider } from './lib/site.jsx'
import UserLayout from './components/UserLayout.jsx'
import { configured } from './lib/supabase.js'
import Home from './pages/Home.jsx'
import Explore from './pages/Explore.jsx'
import FishDetail from './pages/FishDetail.jsx'
import Cart from './pages/Cart.jsx'

// Admin code is loaded only when someone opens /admin.
const AdminApp = lazy(() => import('./pages/admin/AdminApp.jsx'))

export default function App() {
  return (
    <Routes>
      <Route path="/admin/*" element={configured ? <Suspense fallback={null}><AdminApp /></Suspense> : <AdminSetupNote />} />
      <Route element={<SiteProvider><UserLayout /></SiteProvider>}>
        <Route index element={<Home />} />
        <Route path="explore" element={<Explore />} />
        <Route path="fish/:id" element={<FishDetail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="*" element={<p className="page empty">This page does not exist. Go back to the home page to keep browsing.</p>} />
      </Route>
    </Routes>
  )
}

function AdminSetupNote() {
  return (
    <main className="setup-note">
      <h1>Connect Supabase to use the admin</h1>
      <p>The shop is showing sample fish. To add and edit your own, copy <code>.env.example</code> to <code>.env</code>, put in your Supabase URL and keys, run <code>supabase/schema.sql</code> in the Supabase SQL editor, then restart <code>npm run dev</code>.</p>
    </main>
  )
}
