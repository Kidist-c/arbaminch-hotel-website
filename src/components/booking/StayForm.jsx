import { useState } from 'react'
import { useNavigate } from 'react-router'
import { nextDay, toDateValue } from '../../utils/dates'
import Button from '../common/Button'

const fieldClass =
  'mt-2 block h-12 w-full min-w-0 rounded-lg border border-line bg-white px-3 text-base text-charcoal'

// Date and guest form. Pass roomSlug to request a specific room;
// stacked keeps one field per row for narrow columns.
function StayForm({ roomSlug, maxGuests = 4, submitLabel = 'Request Reservation', stacked = false }) {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const navigate = useNavigate()
  const [today] = useState(() => toDateValue(new Date()))
  const guestOptions = Array.from({ length: maxGuests }, (_, index) => index + 1)

  const handleCheckIn = (event) => {
    const value = event.target.value
    setCheckIn(value)
    if (checkOut && checkOut <= value) setCheckOut('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const query = new URLSearchParams({ checkIn, checkOut, guests })
    if (roomSlug) query.set('room', roomSlug)
    navigate(`/reservation?${query}`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`mt-6 grid gap-5 ${stacked ? '' : 'sm:grid-cols-3 lg:grid-cols-4 lg:items-end'}`}
    >
      <label className="min-w-0 text-sm font-semibold">
        Check-in
        <input type="date" required min={today} value={checkIn} onChange={handleCheckIn} className={fieldClass} />
      </label>
      <label className="min-w-0 text-sm font-semibold">
        Check-out
        <input
          type="date"
          required
          min={nextDay(checkIn || today)}
          value={checkOut}
          onChange={(event) => setCheckOut(event.target.value)}
          className={fieldClass}
        />
      </label>
      <label className="min-w-0 text-sm font-semibold">
        Guests
        <select value={guests} onChange={(event) => setGuests(event.target.value)} className={fieldClass}>
          {guestOptions.map((count) => (
            <option key={count} value={count}>
              {count} {count === 1 ? 'guest' : 'guests'}
            </option>
          ))}
        </select>
      </label>
      <Button type="submit" className={`h-12 py-3! ${stacked ? '' : 'sm:col-span-3 lg:col-span-1'}`}>
        {submitLabel}
      </Button>
    </form>
  )
}

export default StayForm
