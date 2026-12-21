import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

// The placeholder from .env.example counts as not connected, so the site falls back to demo data.
export const configured = Boolean(url && key) && !url.includes('your-project')
export const supabase = configured ? createClient(url, key) : null
export const BUCKET = 'fish-media'
