// Creates (or resets the password of) the admin login from .env, then allows that email to edit data.
import { createClient } from '@supabase/supabase-js'

const { VITE_SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: key, ADMIN_EMAIL: email, ADMIN_PASSWORD: password } = process.env
if (!url || !key || !email || !password) {
  console.error('Missing VITE_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ADMIN_EMAIL or ADMIN_PASSWORD in .env')
  process.exit(1)
}
if (password.length < 8) {
  console.error('ADMIN_PASSWORD must be at least 8 characters')
  process.exit(1)
}

const supabase = createClient(url, key, { auth: { persistSession: false } })

// shortcut: only looks at the first 1000 users, fine for a shop with a single admin login.
const { data: list, error: listError } = await supabase.auth.admin.listUsers({ perPage: 1000 })
if (listError) throw listError
const existing = list.users.find((u) => u.email?.toLowerCase() === email.toLowerCase())

const { error: userError } = existing
  ? await supabase.auth.admin.updateUserById(existing.id, { password, email_confirm: true })
  : await supabase.auth.admin.createUser({ email, password, email_confirm: true })
if (userError) throw userError

const { error: adminError } = await supabase.from('admins').upsert({ email: email.toLowerCase() })
if (adminError) throw adminError

console.log(`Admin ready: ${email} (${existing ? 'password updated' : 'created'})`)
