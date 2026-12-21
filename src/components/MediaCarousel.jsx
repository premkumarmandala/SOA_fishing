import { useState } from 'react'
import Media from './Media.jsx'

export default function MediaCarousel({ fish, large = false }) {
  const items = fish.fish_media ?? []
  const [i, setI] = useState(0)
  const go = (d) => setI((n) => (n + d + items.length) % items.length)
  return (
    <div className={`carousel ${large ? 'large' : ''}`}>
      <Media key={items[i]?.id ?? i} item={items[i]} alt={fish.name} />
      {items.length > 1 && (
        <>
          <button className="nav prev" onClick={() => go(-1)} aria-label="Previous photo">‹</button>
          <button className="nav next" onClick={() => go(1)} aria-label="Next photo">›</button>
          <div className="dots" role="tablist" aria-label="Photos and videos">
            {items.map((m, n) => (
              <button key={m.id} role="tab" aria-selected={n === i} aria-label={`${m.kind} ${n + 1} of ${items.length}`} onClick={() => setI(n)} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
