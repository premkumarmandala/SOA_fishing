import { useState } from 'react'
import { Link } from 'react-router-dom'
import Media from './Media.jsx'
import CartButton from './CartButton.jsx'

// The newest fish: a big photo, its details beside it, and thumbnails to switch. Changes only when the visitor picks one.
export default function Spotlight({ title, fishes }) {
  const [i, setI] = useState(0)
  const fish = fishes[i] ?? fishes[0]

  if (!fish) return null
  const meta = [fish.category, fish.size, fish.price].filter(Boolean)

  return (
    <section className="spotlight" aria-label={title}>
      <div className="spotlight-media" key={fish.id}>
        <Media item={fish.fish_media[0]} alt={fish.name} autoPlay />
      </div>
      <div className="spotlight-copy">
        <h2 className="spotlight-label">{title}</h2>
        <p className="spotlight-name">{fish.name}</p>
        {fish.scientific_name && <p className="latin">{fish.scientific_name}</p>}
        {meta.length > 0 && <ul className="meta">{meta.map((m) => <li key={m}>{m}</li>)}</ul>}
        {fish.description && <p className="spotlight-text">{fish.description}</p>}
        <div className="spotlight-actions">
          <CartButton fish={fish} />
          <Link to={`/fish/${fish.id}`} className="btn ghost">View details</Link>
        </div>
      </div>
      {fishes.length > 1 && (
        <div className="spotlight-thumbs" role="tablist" aria-label="Choose a new arrival">
          {fishes.map((f, n) => (
            <button key={f.id} role="tab" aria-selected={n === i} onClick={() => setI(n)} aria-label={f.name}>
              <Media item={f.fish_media.find((m) => m.kind === 'image') ?? f.fish_media[0]} alt="" />
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
