# SOA

A fish showcase site with two sides:

- **Visitors** browse fish over a 3D underwater background, add fish to a cart, and send the list on WhatsApp.
- **The owner** logs in at `/admin` to add fish, upload photos and videos, and edit every piece of text, the WhatsApp number and the footer details. Nothing needs a developer.

## One-time setup

1. Create a free project at [supabase.com](https://supabase.com).
2. In Supabase, open **SQL Editor**, paste in all of `supabase/schema.sql` and run it. It creates the tables, the photo storage, the security rules and some starter content. Running it again is safe.
3. In Supabase, open **Authentication → Sign In / Providers** and turn **off** "Allow new users to sign up". Only the admin account needs to exist.
4. Copy `.env.example` to `.env` and fill it in. The keys are under **Project Settings → API**.
   - `ADMIN_EMAIL` / `ADMIN_PASSWORD` are the owner's login. Use a long password.
   - `SUPABASE_SERVICE_ROLE_KEY` is only used on your computer by the next step. Never put it on the hosting site.
5. Install and create the admin login:
   ```
   npm install
   npm run seed-admin
   ```
   To change the admin password later, edit `.env` and run `npm run seed-admin` again.
6. Start it: `npm run dev`, then open http://localhost:5173. The admin side is at http://localhost:5173/admin.

## Deploy (Vercel or Netlify)

- Build command `npm run build`, output folder `dist`.
- Add only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment variables on the host.
- `vercel.json` and `public/_redirects` make links such as `/admin` and `/fish/...` work on reload.

## For the owner

- **Add a fish:** Admin → Add fish → fill in the details → pick photos and videos → Save fish.
- **New arrivals banner:** fish with "Show in new arrivals" ticked appear in the big banner on the home page. If none are ticked, the newest fish appear there instead.
- **Hide a fish without deleting it:** untick "Visible on the site".
- **Headline, WhatsApp number, address, phone, hours:** Admin → Site text and contact.
- **Video size:** Supabase's free plan accepts files up to 50 MB. Short clips (10–20 seconds, 720p) load fastest for visitors.

## Development

- `npm test` runs the WhatsApp message tests.
- `.claude/skills/frontend-design` holds the design guidance used to style the site.
