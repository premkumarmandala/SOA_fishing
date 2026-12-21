// Sample shop shown when Supabase is not connected, so the site can be tried locally.
// Same rows as the starter content in supabase/schema.sql, plus photos from public/demo (credits in public/demo/CREDITS.txt).
const photo = (fish, file, n = 0) => ({ id: `${fish}-${n}`, fish_id: fish, kind: 'image', url: `/demo/${file}`, sort_order: n })

export const demoSettings = {
  id: 1,
  site_name: 'SOA',
  hero_title: 'Healthy aquarium fish, ready for your tank',
  hero_text: 'See the fish in our display tanks this week, add the ones you like to your cart, and send us the list on WhatsApp.',
  new_arrivals_title: 'New in our tanks',
  whatsapp_number: '919000000000',
  whatsapp_greeting: 'Hello SOA, I would like to ask about these fish:',
  address: 'Shop 12, Main Road, Visakhapatnam, Andhra Pradesh 530001',
  map_url: 'https://maps.google.com/?q=Visakhapatnam',
  phone: '+91 90000 00000',
  email: 'hello@soa.example',
  hours: 'Open every day, 10 am to 9 pm',
  instagram_url: 'https://instagram.com/',
  facebook_url: 'https://facebook.com/',
  footer_note: 'Every fish is settled in our tanks before it goes home with you. Message us to check what is in stock.',
}

const fish = (id, day, fields, media) => ({
  id, is_new: true, is_published: true, created_at: `2026-12-${day}T06:00:00Z`,
  scientific_name: null, description: null, size: null, price: null, origin: null, habitat: null, care_level: null, diet: null,
  ...fields, fish_media: media,
})

export const demoFishes = [
  fish('clownfish', 17, { name: 'Clownfish', scientific_name: 'Amphiprion ocellaris', category: 'Marine', description: 'Tank-bred and used to aquarium food. Happy with or without an anemone.', size: '5–7 cm', price: '₹1,200 each', origin: 'Tank bred', habitat: 'Reef tank, 26 °C', care_level: 'Easy', diet: 'Marine pellets, frozen brine shrimp' }, [photo('clownfish', 'clownfish.jpg')]),
  fish('blue-tang', 17, { name: 'Blue tang', scientific_name: 'Paracanthurus hepatus', category: 'Marine', description: 'Bright blue swimmer for a large reef tank. Needs plenty of open space.', size: '8–10 cm', price: '₹3,500 each', origin: 'Indo-Pacific', habitat: 'Reef tank, 300 L or more', care_level: 'Expert', diet: 'Algae sheets, marine pellets' }, [photo('blue-tang', 'blue-tang.jpg')]),
  fish('angelfish', 16, { name: 'Angelfish', scientific_name: 'Pterophyllum scalare', category: 'Freshwater', description: 'Tall, calm fish for a planted tank. Keep away from very small fish.', size: '6–8 cm', price: '₹350 each', origin: 'Amazon basin', habitat: 'Tall planted tank, 26–28 °C', care_level: 'Moderate', diet: 'Flakes, bloodworm' }, [photo('angelfish', 'angelfish.jpg')]),
  fish('oranda', 16, { name: 'Oranda goldfish', scientific_name: 'Carassius auratus', category: 'Goldfish', description: 'Fancy goldfish with a soft head cap. Best kept with other slow goldfish.', size: '6–8 cm', price: '₹450 each', origin: 'Tank bred', habitat: 'Cool water, 18–22 °C', care_level: 'Easy', diet: 'Sinking pellets, peas' }, [photo('oranda', 'goldfish.jpg')]),
  fish('betta', 15, { name: 'Betta', scientific_name: 'Betta splendens', category: 'Freshwater', description: 'Long fins in many colours. Keep one male per tank.', size: '6 cm', price: '₹250 each', origin: 'Thailand', habitat: 'Still warm water, 26 °C', care_level: 'Easy', diet: 'Pellets, bloodworm' }, [photo('betta', 'betta.jpg')]),
  fish('guppy', 15, { name: 'Guppy', scientific_name: 'Poecilia reticulata', category: 'Freshwater', description: 'Colourful and lively. Sold as a male and female pair.', size: '3–4 cm', price: '₹120 per pair', origin: 'Tank bred', habitat: 'Community tank, 24–27 °C', care_level: 'Easy', diet: 'Flakes, micro pellets', is_new: false }, [photo('guppy', 'guppy.jpg')]),
  fish('neon-tetra', 14, { name: 'Neon tetra', scientific_name: 'Paracheirodon innesi', category: 'Freshwater', description: 'Small schooling fish with a bright blue stripe. Keep six or more together.', size: '3 cm', price: '₹40 each', origin: 'Amazon basin', habitat: 'Soft, warm water', care_level: 'Easy', diet: 'Flakes, micro pellets', is_new: false }, [photo('neon-tetra', 'neon-tetra.jpg')]),
  fish('platy', 14, { name: 'Platy', scientific_name: 'Xiphophorus maculatus', category: 'Freshwater', description: 'Hardy and peaceful. A good first fish for a new tank.', size: '4–5 cm', price: '₹60 each', origin: 'Tank bred', habitat: 'Community tank, 22–26 °C', care_level: 'Easy', diet: 'Flakes, algae wafers', is_new: false }, [photo('platy', 'platy.jpg')]),
]
