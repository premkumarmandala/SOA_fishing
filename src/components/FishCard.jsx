import { Link } from 'react-router-dom'
import MediaCarousel from './MediaCarousel.jsx'
import CartButton from './CartButton.jsx'

export const detailRows = (f) => [
  ['Size', f.size], ['Price', f.price], ['Origin', f.origin], ['Habitat', f.habitat], ['Care', f.care_level], ['Diet', f.diet],
].filter(([, v]) => v)

export default function FishCard({ fish }) {
  return (
    <article className="fish-card">
      <MediaCarousel fish={fish} />
      <div className="fish-card-body">
        <h3><Link to={`/fish/${fish.id}`}>{fish.name}</Link></h3>
        {fish.scientific_name && <p className="latin">{fish.scientific_name}</p>}
        <dl className="facts">
          {detailRows(fish).slice(0, 3).map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        </dl>
        <CartButton fish={fish} />
      </div>
    </article>
  )
}
