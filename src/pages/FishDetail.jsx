import { Link, useParams } from 'react-router-dom'
import { useSite } from '../lib/site.jsx'
import MediaCarousel from '../components/MediaCarousel.jsx'
import CartButton from '../components/CartButton.jsx'
import { detailRows } from '../components/FishCard.jsx'

export default function FishDetail() {
  const { id } = useParams()
  const { fishes, status } = useSite()
  const fish = fishes.find((f) => f.id === id)

  if (status === 'loading') return <p className="page empty">Loading…</p>
  if (!fish) return <p className="page empty">This fish is no longer listed. <Link to="/explore">Browse the others</Link>.</p>

  return (
    <article className="page detail">
      <MediaCarousel fish={fish} large />
      <div className="detail-copy">
        <p className="crumb"><Link to={`/explore?category=${encodeURIComponent(fish.category)}`}>{fish.category}</Link></p>
        <h1>{fish.name}</h1>
        {fish.scientific_name && <p className="latin">{fish.scientific_name}</p>}
        {fish.description && <p className="lead">{fish.description}</p>}
        <dl className="facts wide">
          {detailRows(fish).map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        </dl>
        <div className="detail-actions">
          <CartButton fish={fish} />
          <Link to="/cart" className="btn ghost">Go to cart</Link>
        </div>
      </div>
    </article>
  )
}
