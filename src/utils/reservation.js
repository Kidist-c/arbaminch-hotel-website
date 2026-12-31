import { getRoomBySlug, rooms } from '../data/rooms.js'
import { formatPrice } from './formatPrice.js'
import { isDate, isEmail, isPhone } from './validators.js'

export const largestCapacity = Math.max(...rooms.map((room) => room.guests))

// Returns an object of error messages; empty when the request is valid
export function validateReservation(values, today) {
  const { name, email, phone, room, checkIn, checkOut, guests } = values
  const errors = {}
  const selected = getRoomBySlug(room)
  const limit = selected?.guests ?? largestCapacity
  const count = Number(guests)

  if (name.trim().length < 2) errors.name = 'Enter your full name.'
  if (!isEmail(email)) errors.email = 'Enter an email address like name@example.com.'
  if (!isPhone(phone)) errors.phone = 'Enter a phone number with 9 to 15 digits.'
  if (!selected) errors.room = 'Choose a room.'
  if (!isDate(checkIn)) errors.checkIn = 'Choose a check-in date.'
  else if (checkIn < today) errors.checkIn = 'Check-in cannot be in the past.'
  if (!isDate(checkOut)) errors.checkOut = 'Choose a check-out date.'
  else if (isDate(checkIn) && checkOut <= checkIn)
    errors.checkOut = 'Check-out must be later than check-in.'
  if (!Number.isInteger(count) || count < 1) errors.guests = 'Enter a whole number of guests, at least 1.'
  else if (count > limit)
    errors.guests = `${selected ? 'This room' : 'Our largest room'} takes up to ${limit} guests.`

  return errors
}

// UTC arithmetic, so daylight saving changes cannot alter the count
export const countNights = (checkIn, checkOut) =>
  (Date.parse(checkOut) - Date.parse(checkIn)) / 86_400_000

// Label and value pairs, shared by the on-screen summary and the message text
export function summarizeReservation(values) {
  const room = getRoomBySlug(values.room)
  const nights = countNights(values.checkIn, values.checkOut)
  return [
    ['Name', values.name.trim()],
    ['Email', values.email.trim()],
    ['Phone', values.phone.trim()],
    ['Room', room.name],
    ['Check-in', values.checkIn],
    ['Check-out', values.checkOut],
    ['Nights', String(nights)],
    ['Guests', String(Number(values.guests))],
    ['Illustrative estimate', formatPrice(room.price * nights)],
    ['Additional requests', values.requests.trim() || 'None'],
  ]
}

export const toMessage = (rows) =>
  ['Reservation request (not a confirmed booking)', ...rows.map(([label, value]) => `${label}: ${value}`)].join('\n')
