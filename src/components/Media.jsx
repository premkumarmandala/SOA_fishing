// One photo or video. Falls back to a drawn fish when the admin has not uploaded anything yet.
export default function Media({ item, alt, autoPlay = false, className = '' }) {
  if (!item) {
    return (
      <div className={`media placeholder ${className}`} role="img" aria-label={`${alt}: no photo yet`}>
        <svg viewBox="0 0 120 60" aria-hidden="true"><path d="M10 30c20-26 60-30 85-6l15-14v40L95 36C70 60 30 56 10 30z" /><circle cx="28" cy="26" r="3" /></svg>
      </div>
    )
  }
  if (item.kind === 'video') {
    return autoPlay
      ? <video className={`media ${className}`} src={item.url} autoPlay muted loop playsInline aria-label={alt} />
      : <video className={`media ${className}`} src={item.url} controls muted playsInline preload="metadata" aria-label={alt} />
  }
  return <img className={`media ${className}`} src={item.url} alt={alt} loading="lazy" />
}
