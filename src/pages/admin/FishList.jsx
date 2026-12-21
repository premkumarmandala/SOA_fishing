import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase, BUCKET } from '../../lib/supabase.js'
import { getFishes } from '../../lib/data.js'
import Media from '../../components/Media.jsx'

export default function FishList() {
  const [fishes, setFishes] = useState(null)
  const [error, setError] = useState('')

  const load = () => getFishes({ includeHidden: true }).then(setFishes).catch((e) => setError(e.message))
  useEffect(() => { load() }, [])

  async function remove(fish) {
    if (!confirm(`Delete ${fish.name} and all its photos and videos? This cannot be undone.`)) return
    const paths = fish.fish_media.map((m) => m.path).filter(Boolean)
    if (paths.length) {
      const { error } = await supabase.storage.from(BUCKET).remove(paths)
      if (error) return setError(`Could not delete the files: ${error.message}`)
    }
    const { error } = await supabase.from('fishes').delete().eq('id', fish.id)
    if (error) return setError(`Could not delete ${fish.name}: ${error.message}`)
    load()
  }

  return (
    <>
      <div className="a-head">
        <h1>Fish</h1>
        <Link to="/admin/fish/new" className="a-btn primary">Add fish</Link>
      </div>
      {error && <p className="a-error" role="alert">{error}</p>}
      {fishes === null && !error && <p>Loading…</p>}
      {fishes?.length === 0 && <p>No fish yet. Add the first one and it appears on the home page.</p>}
      <ul className="a-list">
        {fishes?.map((f) => (
          <li key={f.id}>
            <Media item={f.fish_media[0]} alt="" />
            <div>
              <Link to={`/admin/fish/${f.id}`} className="a-name">{f.name}</Link>
              <p>
                {f.category}, {f.fish_media.length} photos/videos
                {!f.is_published && <span className="a-tag">Hidden</span>}
                {f.is_new && <span className="a-tag new">New</span>}
              </p>
            </div>
            <Link to={`/admin/fish/${f.id}`} className="a-btn">Edit</Link>
            <button className="a-btn danger" onClick={() => remove(f)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  )
}
