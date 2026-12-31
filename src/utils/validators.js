export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())

// Digits with optional +, spaces, hyphens and brackets; 9 to 15 digits in total
export function isPhone(value) {
  const digits = value.replace(/\D/g, '')
  return /^\+?[\d\s()-]+$/.test(value.trim()) && digits.length >= 9 && digits.length <= 15
}

// Rejects impossible dates such as 2027-02-30
export function isDate(value) {
  const time = Date.parse(`${value}T00:00:00Z`)
  return !Number.isNaN(time) && new Date(time).toISOString().slice(0, 10) === value
}
