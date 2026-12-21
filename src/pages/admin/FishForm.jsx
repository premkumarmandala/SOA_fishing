import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase, BUCKET } from '../../lib/supabase.js'
import { getFish } from '../../lib/data.js'
import Media from '../../components/Media.jsx'

const FIELDS = [
  ['name', 'Name', true], ['scientific_name', 'Scientific name'], ['category', 'Category (fish are grouped by this)', true],
  ['size', 'Size'], ['price', 'Price (for example ₹500 / kg)'], ['origin', 'Origin'], ['habitat', 'Habitat'],
  ['care_level', 'Care level'], ['diet', 'Diet'],
]
const EMPTY = { name: '', scientific_name: '', category: '', description: '', size: '', price: '', origin: '', habitat: '', care_level: '', diet: '', is_new: true, is_published: true }
const MAX_MB = 50 // Supabase free plan's default upload limit

export default function FishForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [fish, setFish] = useState(id ? null : EMPTY)
  const [media, setMedia] = useState([])
  const [files, setFiles] = useState([])
  const [categories, setCategories] = useState([])
  const [msg, setMsg] = useState({ text: '', error: false })
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    supabase.from('fishes').select('category').then(({ data }) => setCategories([...new Set((data ?? []).map((r) => r.category))]))
    if (!id) return
    getFish(id).then((f) => {
      if (!f) return navigate('/admin', { replace: true })
      const { fish_media, ...rest } = f
      setFish({ ...EMPTY, ...Object.fromEntries(Object.entries(rest).map(([k, v]) => [k, v ?? ''])) })
      setMedia(fish_media)
    }).catch((e) => setMsg({ text: e.message, error: true }))
  }, [id, navigate])

  if (!fish) return <p>Loading…</p>

  const set = (k) => (e) => setFish({ ...fish, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  async function save(e) {
    e.preventDefault()
    const tooBig = files.find((f) => f.size > MAX_MB * 1024 * 1024)
    if (tooBig) return setMsg({ text: `${tooBig.name} is larger than ${MAX_MB} MB. Compress it or pick a shorter clip.`, error: true })
    setBusy(true)
    setMsg({ text: 'Saving…', error: false })
    const { id: _id, created_at, ...row } = fish
    const clean = Object.fromEntries(Object.entries(row).map(([k, v]) => [k, typeof v === 'string' ? v.trim() || null : v]))
    clean.category ??= 'Other'

    const { data: saved, error } = id
      ? await supabase.from('fishes').update(clean).eq('id', id).select().single()
      : await supabase.from('fishes').insert(clean).select().single()
    if (error) { setBusy(false); return setMsg({ text: `Could not save: ${error.message}`, error: true }) }

    let order = media.length
    for (const file of files) {
      const path = `${saved.id}/${Date.now()}-${file.name.replace(/[^\w.-]/g, '_')}`
      const up = await supabase.storage.from(BUCKET).upload(path, file, { contentType: file.type })
      if (up.error) { setBusy(false); return setMsg({ text: `Saved the details, but ${file.name} did not upload: ${up.error.message}`, error: true }) }
      const url = supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl
      const kind = file.type.startsWith('video') ? 'video' : 'image'
      const ins = await supabase.from('fish_media').insert({ fish_id: saved.id, kind, url, path, sort_order: order++ })
      if (ins.error) { setBusy(false); return setMsg({ text: `Could not attach ${file.name}: ${ins.error.message}`, error: true }) }
    }
    setBusy(false)
    setFiles([])
    if (!id) return navigate(`/admin/fish/${saved.id}`, { replace: true })
    setMedia((await getFish(id)).fish_media)
    setMsg({ text: 'Saved. The site shows the changes on the next page load.', error: false })
  }

  async function removeMedia(m) {
    if (!confirm('Delete this photo or video?')) return
    if (m.path) await supabase.storage.from(BUCKET).remove([m.path])
    const { error } = await supabase.from('fish_media').delete().eq('id', m.id)
    if (error) return setMsg({ text: error.message, error: true })
    setMedia(media.filter((x) => x.id !== m.id))
  }

  async function move(index, dir) {
    const next = [...media]
    const j = index + dir
    if (j < 0 || j >= next.length) return
    ;[next[index], next[j]] = [next[j], next[index]]
    setMedia(next)
    const results = await Promise.all(next.map((m, n) => supabase.from('fish_media').update({ sort_order: n }).eq('id', m.id)))
    const failed = results.find((r) => r.error)
    if (failed) setMsg({ text: `Could not save the new order: ${failed.error.message}`, error: true })
  }

  return (
    <form className="a-form" onSubmit={save}>
      <div className="a-head">
        <h1>{id ? `Edit ${fish.name || 'fish'}` : 'Add fish'}</h1>
        <button className="a-btn ghost" type="button" onClick={() => navigate('/admin')}>Back to list</button>
      </div>

      <div className="a-fields">
        {FIELDS.map(([k, label, required]) => (
          <label key={k}>{label}
            <input value={fish[k]} onChange={set(k)} required={required} list={k === 'category' ? 'categories' : undefined} />
          </label>
        ))}
        <datalist id="categories">{categories.map((c) => <option key={c} value={c} />)}</datalist>
        <label className="full">Description<textarea rows="4" value={fish.description} onChange={set('description')} /></label>
        <label className="check"><input type="checkbox" checked={fish.is_new} onChange={set('is_new')} /> Show in "new arrivals" on the home page</label>
        <label className="check"><input type="checkbox" checked={fish.is_published} onChange={set('is_published')} /> Visible on the site</label>
      </div>

      <h2>Photos and videos</h2>
      <p className="a-hint">The first one is the main picture on cards. Use the arrows to change the order.</p>
      <ul className="a-media">
        {media.map((m, n) => (
          <li key={m.id}>
            <Media item={m} alt={`${m.kind} ${n + 1}`} />
            <div className="a-media-tools">
              <button type="button" className="a-btn small" onClick={() => move(n, -1)} disabled={n === 0} aria-label="Move earlier">←</button>
              <button type="button" className="a-btn small" onClick={() => move(n, 1)} disabled={n === media.length - 1} aria-label="Move later">→</button>
              <button type="button" className="a-btn small danger" onClick={() => removeMedia(m)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
      <label className="a-upload">Add photos or videos
        <input type="file" accept="image/*,video/*" multiple onChange={(e) => setFiles([...e.target.files])} />
      </label>
      {files.length > 0 && <p className="a-hint">{files.length} file(s) upload when you save.</p>}

      {msg.text && <p className={msg.error ? 'a-error' : 'a-ok'} role="status">{msg.text}</p>}
      <button className="a-btn primary big" disabled={busy}>{busy ? 'Saving…' : 'Save fish'}</button>
    </form>
  )
}
