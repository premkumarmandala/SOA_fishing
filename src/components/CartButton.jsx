import { useSite } from '../lib/site.jsx'

export default function CartButton({ fish }) {
  const { inCart, toggleCart } = useSite()
  const added = inCart(fish.id)
  return (
    <button className={`btn ${added ? 'added' : 'primary'}`} onClick={() => toggleCart(fish.id)} aria-pressed={added}>
      {added ? 'Remove from cart' : 'Add to cart'}
    </button>
  )
}
