import { useSearchParams } from 'react-router-dom'
import { useSite } from '../lib/site.jsx'
import FishCard from '../components/FishCard.jsx'

export default function Explore() {
  const { fishes, status } = useSite()
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? ''
  const q = (params.get('q') ?? '').toLowerCase()
  const categories = [...new Set(fishes.map((f) => f.category))]
  const shown = fishes.filter((f) =>
    (!category || f.category === category) &&
    (!q || [f.name, f.scientific_name, f.description].some((s) => s?.toLowerCase().includes(q))))

  const set = (key, value) => {
    const next = new URLSearchParams(params)
    value ? next.set(key, value) : next.delete(key)
    setParams(next, { replace: true })
  }

  return (
    <div className="page">
      <h1>Explore the fish</h1>
      <div className="filters">
        <label className="search">
          <span className="sr-only">Search fish</span>
          <input type="search" placeholder="Search by name" value={params.get('q') ?? ''} onChange={(e) => set('q', e.target.value)} />
        </label>
        <div className="chips" role="group" aria-label="Filter by category">
          <button aria-pressed={!category} onClick={() => set('category', '')}>All</button>
          {categories.map((c) => <button key={c} aria-pressed={category === c} onClick={() => set('category', c)}>{c}</button>)}
        </div>
      </div>
      {status === 'loading' && <p className="empty">Loading fish…</p>}
      {status === 'ready' && shown.length === 0 && <p className="empty">No fish match that search. Clear it or pick another category.</p>}
      <div className="grid">{shown.map((f) => <FishCard key={f.id} fish={f} />)}</div>
    </div>
  )
}
