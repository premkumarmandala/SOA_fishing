import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildWhatsAppUrl } from './whatsapp.js'

test('builds a wa.me link with digits only and the fish written out', () => {
  const url = buildWhatsAppUrl('+91 90000-00000', [
    { name: 'Pomfret', scientific_name: 'Pampus argenteus', size: '300 g', price: '₹1,100 / kg' },
    { name: 'Rohu' },
  ], 'Hi SOA')
  assert.ok(url.startsWith('https://wa.me/919000000000?text='))
  const text = decodeURIComponent(url.split('?text=')[1])
  assert.equal(text, 'Hi SOA\n\n1. Pomfret\n   (Pampus argenteus)\n   Size: 300 g\n   Price: ₹1,100 / kg\n2. Rohu')
})

test('survives a missing number and special characters', () => {
  const url = buildWhatsAppUrl(null, [{ name: 'Fish & chips?' }])
  assert.ok(url.startsWith('https://wa.me/?text='))
  assert.ok(decodeURIComponent(url).includes('Fish & chips?'))
})
