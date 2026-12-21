export default function Footer({ settings: s }) {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <p className="brand">{s.site_name || 'SOA'}</p>
        {s.footer_note && <p>{s.footer_note}</p>}
      </div>
      <div>
        <h2>Visit us</h2>
        {s.address && <address>{s.address}</address>}
        {s.hours && <p>{s.hours}</p>}
        {s.map_url && <a href={s.map_url} target="_blank" rel="noreferrer">Open in Google Maps</a>}
      </div>
      <div>
        <h2>Talk to us</h2>
        {s.phone && <p><a href={`tel:${s.phone.replace(/\s/g, '')}`}>{s.phone}</a></p>}
        {s.email && <p><a href={`mailto:${s.email}`}>{s.email}</a></p>}
        <p className="socials">
          {s.instagram_url && <a href={s.instagram_url} target="_blank" rel="noreferrer">Instagram</a>}
          {s.facebook_url && <a href={s.facebook_url} target="_blank" rel="noreferrer">Facebook</a>}
        </p>
      </div>
      <p className="copyright">© {new Date().getFullYear()} {s.site_name || 'SOA'}</p>
    </footer>
  )
}
