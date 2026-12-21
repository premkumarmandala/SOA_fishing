-- SOA: run this once in Supabase → SQL Editor. Safe to run again.

create table if not exists public.fishes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  scientific_name text,
  category text not null default 'Other',
  description text,
  size text,
  price text,
  origin text,
  habitat text,
  care_level text,
  diet text,
  is_new boolean not null default true,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.fish_media (
  id uuid primary key default gen_random_uuid(),
  fish_id uuid not null references public.fishes(id) on delete cascade,
  kind text not null check (kind in ('image', 'video')),
  url text not null,
  path text, -- storage path, null for external URLs
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists fish_media_fish_id on public.fish_media(fish_id);

create table if not exists public.settings (
  id int primary key default 1 check (id = 1),
  site_name text not null default 'SOA',
  hero_title text,
  hero_text text,
  new_arrivals_title text,
  whatsapp_number text,
  whatsapp_greeting text,
  address text,
  map_url text,
  phone text,
  email text,
  hours text,
  instagram_url text,
  facebook_url text,
  footer_note text
);

-- Only emails listed here can change data. Filled by `npm run seed-admin`.
create table if not exists public.admins (email text primary key);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

alter table public.fishes enable row level security;
alter table public.fish_media enable row level security;
alter table public.settings enable row level security;
alter table public.admins enable row level security; -- no policies: only is_admin() reads it

drop policy if exists "read published fish" on public.fishes;
create policy "read published fish" on public.fishes for select using (is_published or public.is_admin());
drop policy if exists "admin writes fish" on public.fishes;
create policy "admin writes fish" on public.fishes for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "read media" on public.fish_media;
create policy "read media" on public.fish_media for select using (true);
drop policy if exists "admin writes media" on public.fish_media;
create policy "admin writes media" on public.fish_media for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "read settings" on public.settings;
create policy "read settings" on public.settings for select using (true);
drop policy if exists "admin writes settings" on public.settings;
create policy "admin writes settings" on public.settings for update using (public.is_admin()) with check (public.is_admin());

-- Storage bucket for photos and videos (public read, admin write)
insert into storage.buckets (id, name, public) values ('fish-media', 'fish-media', true)
on conflict (id) do nothing;

drop policy if exists "admin uploads fish media" on storage.objects;
create policy "admin uploads fish media" on storage.objects for insert to authenticated
  with check (bucket_id = 'fish-media' and public.is_admin());
drop policy if exists "admin updates fish media" on storage.objects;
create policy "admin updates fish media" on storage.objects for update to authenticated
  using (bucket_id = 'fish-media' and public.is_admin());
drop policy if exists "admin deletes fish media" on storage.objects;
create policy "admin deletes fish media" on storage.objects for delete to authenticated
  using (bucket_id = 'fish-media' and public.is_admin());

-- Starter content (dummy location; the admin edits all of it in Settings)
insert into public.settings (id, site_name, hero_title, hero_text, new_arrivals_title, whatsapp_number, whatsapp_greeting,
  address, map_url, phone, email, hours, instagram_url, facebook_url, footer_note)
values (1, 'SOA', 'Healthy aquarium fish, ready for your tank',
  'See the fish in our display tanks this week, add the ones you like to your cart, and send us the list on WhatsApp.',
  'New in our tanks', '919000000000', 'Hello SOA, I would like to ask about these fish:',
  'Shop 12, Main Road, Visakhapatnam, Andhra Pradesh 530001',
  'https://maps.google.com/?q=Visakhapatnam',
  '+91 90000 00000', 'hello@soa.example', 'Open every day, 10 am to 9 pm',
  'https://instagram.com/', 'https://facebook.com/', 'Every fish is settled in our tanks before it goes home with you. Message us to check what is in stock.')
on conflict (id) do nothing;

insert into public.fishes (name, scientific_name, category, description, size, price, origin, habitat, care_level, diet)
select * from (values
  ('Clownfish', 'Amphiprion ocellaris', 'Marine', 'Tank-bred and used to aquarium food. Happy with or without an anemone.', '5–7 cm', '₹1,200 each', 'Tank bred', 'Reef tank, 26 °C', 'Easy', 'Marine pellets, frozen brine shrimp'),
  ('Blue tang', 'Paracanthurus hepatus', 'Marine', 'Bright blue swimmer for a large reef tank. Needs plenty of open space.', '8–10 cm', '₹3,500 each', 'Indo-Pacific', 'Reef tank, 300 L or more', 'Expert', 'Algae sheets, marine pellets'),
  ('Angelfish', 'Pterophyllum scalare', 'Freshwater', 'Tall, calm fish for a planted tank. Keep away from very small fish.', '6–8 cm', '₹350 each', 'Amazon basin', 'Tall planted tank, 26–28 °C', 'Moderate', 'Flakes, bloodworm'),
  ('Oranda goldfish', 'Carassius auratus', 'Goldfish', 'Fancy goldfish with a soft head cap. Best kept with other slow goldfish.', '6–8 cm', '₹450 each', 'Tank bred', 'Cool water, 18–22 °C', 'Easy', 'Sinking pellets, peas'),
  ('Betta', 'Betta splendens', 'Freshwater', 'Long fins in many colours. Keep one male per tank.', '6 cm', '₹250 each', 'Thailand', 'Still warm water, 26 °C', 'Easy', 'Pellets, bloodworm'),
  ('Guppy', 'Poecilia reticulata', 'Freshwater', 'Colourful and lively. Sold as a male and female pair.', '3–4 cm', '₹120 per pair', 'Tank bred', 'Community tank, 24–27 °C', 'Easy', 'Flakes, micro pellets'),
  ('Neon tetra', 'Paracheirodon innesi', 'Freshwater', 'Small schooling fish with a bright blue stripe. Keep six or more together.', '3 cm', '₹40 each', 'Amazon basin', 'Soft, warm water', 'Easy', 'Flakes, micro pellets'),
  ('Platy', 'Xiphophorus maculatus', 'Freshwater', 'Hardy and peaceful. A good first fish for a new tank.', '4–5 cm', '₹60 each', 'Tank bred', 'Community tank, 22–26 °C', 'Easy', 'Flakes, algae wafers')
) as v
where not exists (select 1 from public.fishes);
