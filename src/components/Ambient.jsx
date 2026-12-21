// Decorative tank-water background behind every visitor page: drifting light, slow shapes, rising bubbles. CSS does all the motion.
const BUBBLES = Array.from({ length: 14 }, (_, n) => ({
  '--x': `${(n * 37) % 100}%`,
  '--size': `${4 + ((n * 7) % 10)}px`,
  '--dur': `${18 + ((n * 11) % 16)}s`,
  '--delay': `${-((n * 5) % 30)}s`,
}))

export default function Ambient() {
  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient-wash" />
      <div className="ambient-far">
        <span className="orb orb-1" />
        <span className="orb orb-2" />
        <span className="orb orb-3" />
      </div>
      <div className="ambient-near">
        <span className="blob" />
        <span className="shape ring" />
        <span className="shape square" />
        <span className="shape ring small" />
      </div>
      <div className="bubbles">{BUBBLES.map((s, n) => <span key={n} style={s} />)}</div>
    </div>
  )
}
