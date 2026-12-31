import { toWhatsAppUrl } from '../utils/whatsapp'

// Placeholders only. Replace these before using the site for a real business.
export const contactDetails = [
  { label: 'Phone', value: 'Placeholder: +251 XX XXX XXXX' },
  { label: 'Email', value: 'Placeholder: hello@example.com' },
  { label: 'Location', value: 'Arba Minch, South Ethiopia' },
]

// Set VITE_WHATSAPP_NUMBER in .env.local; the link stays hidden without a valid number
export const buildWhatsAppUrl = (message) =>
  toWhatsAppUrl(import.meta.env.VITE_WHATSAPP_NUMBER, message)
export const whatsAppUrl = toWhatsAppUrl(import.meta.env.VITE_WHATSAPP_NUMBER)
