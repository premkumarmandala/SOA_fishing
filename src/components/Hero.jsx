import { Link } from 'react-router-dom'

const VIDEO_ID = 'XVkADAwOXnU'
// Muted, looping, no controls: YouTube needs playlist=<same id> to loop a single video.
const VIDEO_SRC = `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&controls=0&disablekb=1&playsinline=1&rel=0&iv_load_policy=3`

// Home page only: an aquarium video plays behind the headline. The video's thumbnail shows while it loads and for visitors who turn off motion.
export default function Hero({ title, text, loading = false }) {
  return (
    <section className="hero" style={{ '--poster': `url(https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg)` }}>
      <div className="hero-video" aria-hidden="true">
        <iframe src={VIDEO_SRC} title="Background video" tabIndex={-1} allow="autoplay; encrypted-media; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" />
      </div>
      <div className="hero-bubbles" aria-hidden="true" />
      <div className="hero-plate">
        {/* Hold the space while settings load so the default title does not flash first. */}
        <h1>{loading ? '\u00a0' : title || 'Healthy aquarium fish, ready for your tank'}</h1>
        {text && <p>{text}</p>}
        <Link to="/explore" className="btn primary">Browse all fish</Link>
      </div>
    </section>
  )
}
