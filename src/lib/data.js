import { supabase } from './supabase.js'
import { demoFishes, demoSettings } from './demo.js'

const sortMedia = (fish) => ({ ...fish, fish_media: [...(fish.fish_media ?? [])].sort((a, b) => a.sort_order - b.sort_order) })

export async function getSettings() {
  if (!supabase) return demoSettings
  const { data, error } = await supabase.from('settings').select('*').eq('id', 1).maybeSingle()
  if (error) throw error
  return data ?? {}
}

// Published fish for visitors; RLS also returns unpublished ones when the admin is logged in.
export async function getFishes({ includeHidden = false } = {}) {
  if (!supabase) return demoFishes
  let q = supabase.from('fishes').select('*, fish_media(*)').order('created_at', { ascending: false })
  if (!includeHidden) q = q.eq('is_published', true)
  const { data, error } = await q
  if (error) throw error
  return data.map(sortMedia)
}

export async function getFish(id) {
  if (!supabase) return demoFishes.find((f) => f.id === id) ?? null
  const { data, error } = await supabase.from('fishes').select('*, fish_media(*)').eq('id', id).maybeSingle()
  if (error) throw error
  return data && sortMedia(data)
}
