// Accepts an international number with country code, e.g. "+251 9XX XXX XXX" with real digits
export function toWhatsAppUrl(number = '', message = '') {
  const digits = number.trim().replace(/^\+/, '').replace(/[\s()-]/g, '')
  return /^[1-9]\d{7,14}$/.test(digits) ? `https://wa.me/${digits}${message && `?text=${encodeURIComponent(message)}`}` : null
}
