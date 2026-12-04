/** Build a safe WhatsApp Click-to-Chat URL for manual order handoff. */
export function normalizeWhatsAppNumber(value: string): string {
  return value.trim().replace(/[^\\d]/g, '')
}

export function buildWhatsAppUrl(phone: string, message: string): string | null {
  const number = normalizeWhatsAppNumber(phone)
  if (!number || number.length < 8 || number.length > 15) return null
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
