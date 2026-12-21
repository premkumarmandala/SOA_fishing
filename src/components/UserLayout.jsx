import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useSite } from '../lib/site.jsx'
import { configured } from '../lib/supabase.js'
import Footer from './Footer.jsx'
import Ambient from './Ambient.jsx'

export default function UserLayout() {
  const { settings, cart, status } = useSite()
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  return (
    <>
      <Ambient />
      {!configured && (
        <p className="demo-note">Demo mode: these are sample fish. Add your Supabase keys to <code>.env</code> to show and edit your own.</p>
      )}
      <header className="topbar">
        <Link to="/" className="brand">{settings.site_name || 'SOA'}</Link>
        <nav aria-label="Main">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/explore">Explore</NavLink>
          <NavLink to="/cart" className="cart-link">
            Cart{cart.length > 0 && <span className="count" aria-label={`${cart.length} fish in cart`}>{cart.length}</span>}
          </NavLink>
        </nav>
      </header>
      <main>
        {status === 'error' && (
          <p className="page empty" role="alert">The fish list could not load. Check your connection and refresh the page.</p>
        )}
        <Outlet />
      </main>
      <Footer settings={settings} />
    </>
  )
}
