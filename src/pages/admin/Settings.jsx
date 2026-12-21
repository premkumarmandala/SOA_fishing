import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase.js'
import { getSettings } from '../../lib/data.js'

const GROUPS = [
  ['Home page', [['site_name', 'Site name'], ['hero_title', 'Big headline'], ['hero_text', 'Text under the headline', true], ['new_arrivals_title', 'Title of the new arrivals banner']]],
  ['WhatsApp', [['whatsapp_number', 'WhatsApp number with country code (for example 919876543210)'], ['whatsapp_greeting', 'First line of the message', true]]],
  ['Footer and contact', [['address', 'Address', true], ['map_url', 'Google Maps link'], ['phone', 'Phone'], ['email', 'Email'], ['hours', 'Opening hours'], ['instagram_url', 'Instagram link'], ['facebook_url', 'Facebook link'], ['footer_note', 'Footer note', true]]],
]

export default function Settings() {
  const [s, setS] = useState(null)
  const [msg, setMsg] = useState({ text: '', error: false })

  useEffect(() => { getSettings().then((d) => setS(d)).catch((e) => setMsg({ text: e.message, error: true })) }, [])
  if (!s) return <p>{msg.text || 'Loading…'}</p>

  async function save(e) {
    e.preventDefault()
    const { id, ...row } = s
    const clean = Object.fromEntries(Object.entries(row).map(([k, v]) => [k, typeof v === 'string' ? v.trim() || null : v]))
    clean.site_name ??= 'SOA'
    const { error } = await supabase.from('settings').update(clean).eq('id', 1)
    setMsg(error ? { text: `Could not save: ${error.message}`, error: true } : { text: 'Saved. Refresh the site to see it.', error: false })
  }

  return (
    <form className="a-form" onSubmit={save}>
      <h1>Site text and contact</h1>
      {GROUPS.map(([title, fields]) => (
        <fieldset key={title}>
          <legend>{title}</legend>
          <div className="a-fields">
            {fields.map(([k, label, long]) => (
              <label key={k} className={long ? 'full' : ''}>{label}
                {long
                  ? <textarea rows="3" value={s[k] ?? ''} onChange={(e) => setS({ ...s, [k]: e.target.value })} />
                  : <input value={s[k] ?? ''} onChange={(e) => setS({ ...s, [k]: e.target.value })} />}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      {msg.text && <p className={msg.error ? 'a-error' : 'a-ok'} role="status">{msg.text}</p>}
      <button className="a-btn primary big">Save changes</button>
    </form>
  )
}
