import { Link } from 'react-router-dom'
import { useSite } from '../lib/site.jsx'
import Hero from '../components/Hero.jsx'
import Spotlight from '../components/Spotlight.jsx'
import Media from '../components/Media.jsx'

export default function Home() {
  const { settings, fishes, status } = useSite()
  const flagged = fishes.filter((f) => f.is_new)
  const newest = (flagged.length ? flagged : fishes).slice(0, 6)
  const categories = [...new Set(fishes.map((f) => f.category))]

  return (
    <>
      <Hero title={settings.hero_title} text={settings.hero_text} loading={status === 'loading'} />
      {status === 'ready' && fishes.length === 0 && (
        <p className="page empty">New fish are on the way. Check back soon.</p>
      )}
      <Spotlight title={settings.new_arrivals_title || 'New in our tanks'} fishes={newest} />
      {categories.map((cat) => (
        <section className="row" key={cat}>
          <div className="row-head">
            <h2>{cat}</h2>
            <Link to={`/explore?category=${encodeURIComponent(cat)}`}>See all {cat.toLowerCase()}</Link>
          </div>
          <ul className="row-track">
            {fishes.filter((f) => f.category === cat).map((f) => (
              <li key={f.id}>
                <Link to={`/fish/${f.id}`} className="tile">
                  <Media item={f.fish_media.find((m) => m.kind === 'image') ?? f.fish_media[0]} alt="" />
                  <span>{f.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
