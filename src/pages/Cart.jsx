import { Link } from 'react-router-dom'
import { useSite } from '../lib/site.jsx'
import { buildWhatsAppUrl } from '../lib/whatsapp.js'
import Media from '../components/Media.jsx'

export default function Cart() {
  const { cart, toggleCart, clearCart, settings } = useSite()
  const hasNumber = /\d{6,}/.test(String(settings.whatsapp_number ?? '').replace(/\D/g, ''))

  if (cart.length === 0) {
    return (
      <div className="page cart">
        <h1>Your cart is empty</h1>
        <p className="empty">Add fish you like while you browse, then send the list to us on WhatsApp.</p>
        <Link to="/explore" className="btn primary">Browse fish</Link>
      </div>
    )
  }

  return (
    <div className="page cart">
      <h1>Your cart</h1>
      <ul className="cart-list">
        {cart.map((f) => (
          <li key={f.id}>
            <Media item={f.fish_media.find((m) => m.kind === 'image') ?? f.fish_media[0]} alt="" />
            <div>
              <Link to={`/fish/${f.id}`} className="cart-name">{f.name}</Link>
              <p>{[f.size, f.price].filter(Boolean).join(', ')}</p>
            </div>
            <button className="btn ghost small" onClick={() => toggleCart(f.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <div className="cart-send">
        <p>We will reply on WhatsApp with today's price and availability.</p>
        {hasNumber ? (
          <a className="btn primary big" href={buildWhatsAppUrl(settings.whatsapp_number, cart, settings.whatsapp_greeting || undefined)} target="_blank" rel="noreferrer">
            Send on WhatsApp
          </a>
        ) : (
          <p className="empty">WhatsApp ordering is not set up yet. Call us using the number at the bottom of the page.</p>
        )}
        <button className="btn ghost small" onClick={clearCart}>Empty cart</button>
      </div>
    </div>
  )
}
