import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getFishes, getSettings } from './data.js'

const SiteContext = createContext(null)
const CART_KEY = 'soa-cart'

const readCart = () => {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) ?? [] } catch { return [] }
}

// shortcut: loads every published fish once; add paging if the catalogue grows past a few hundred fish.
export function SiteProvider({ children }) {
  const [settings, setSettings] = useState({})
  const [fishes, setFishes] = useState([])
  const [status, setStatus] = useState('loading')
  const [cartIds, setCartIds] = useState(readCart)

  useEffect(() => {
    Promise.all([getSettings(), getFishes()])
      .then(([s, f]) => { setSettings(s); setFishes(f); setStatus('ready') })
      .catch((e) => { console.error(e); setStatus('error') })
  }, [])

  useEffect(() => { localStorage.setItem(CART_KEY, JSON.stringify(cartIds)) }, [cartIds])

  useEffect(() => { if (settings.site_name) document.title = settings.site_name }, [settings.site_name])

  const toggleCart = useCallback((id) => setCartIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id])), [])

  const value = useMemo(() => {
    // Fish the admin deleted or hid drop out of the cart automatically.
    const cart = cartIds.map((id) => fishes.find((f) => f.id === id)).filter(Boolean)
    return {
      settings, fishes, status, cart, toggleCart,
      inCart: (id) => cartIds.includes(id),
      clearCart: () => setCartIds([]),
    }
  }, [settings, fishes, status, cartIds, toggleCart])

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}

export const useSite = () => useContext(SiteContext)
