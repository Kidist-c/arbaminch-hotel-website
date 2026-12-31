import { useState } from 'react'
import { useNavigate } from 'react-router'
import { nextDay, toDateValue } from '../../utils/dates'
import Button from '../common/Button'
import Container from '../common/Container'

const fieldClass =
  'mt-2 block h-12 w-full min-w-0 border border-line bg-white px-3 text-base text-charcoal'

function BookingBar() {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const navigate = useNavigate()
  const [today] = useState(() => toDateValue(new Date()))

  const handleCheckIn = (event) => {
    const value = event.target.value
    setCheckIn(value)
    if (checkOut && checkOut <= value) setCheckOut('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const query = new URLSearchParams({ checkIn, checkOut, guests })
    navigate(`/reservation?${query}`)
  }

  return (
    <section aria-labelledby="booking-title" className="border-b border-line bg-white py-10">
      <Container>
        <h2 id="booking-title" className="font-serif text-3xl font-semibold text-forest">
          Plan your stay
        </h2>
        <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-3 lg:grid-cols-4 lg:items-end">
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
              <option value="1">1 guest</option>
              <option value="2">2 guests</option>
              <option value="3">3 guests</option>
              <option value="4">4 guests</option>
            </select>
          </label>
          <Button type="submit" className="h-12 py-3! sm:col-span-3 lg:col-span-1">
            Request Reservation
          </Button>
        </form>
        <p className="mt-4 text-sm text-muted">
          This is a demo. Availability is not checked and nothing is sent or booked.
        </p>
      </Container>
    </section>
  )
}

export default BookingBar