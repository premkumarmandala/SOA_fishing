// Builds the wa.me link that opens WhatsApp with the cart written out as a message.
export function buildWhatsAppUrl(number, fishes, greeting = 'Hello, I would like to ask about these fish:') {
  const digits = String(number ?? '').replace(/\D/g, '')
  const lines = fishes.map((f, i) => {
    const details = [
      f.scientific_name && `(${f.scientific_name})`,
      f.category && `Category: ${f.category}`,
      f.size && `Size: ${f.size}`,
      f.price && `Price: ${f.price}`,
    ].filter(Boolean)
    return `${i + 1}. ${f.name}${details.length ? '\n   ' + details.join('\n   ') : ''}`
  })
  const text = [greeting, '', ...lines].join('\n')
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
}
