import { useState } from 'react'
import { getRoomBySlug, rooms } from '../../data/rooms'
import { nextDay, toDateValue } from '../../utils/dates'
import { largestCapacity, validateReservation } from '../../utils/reservation'
import Button from '../common/Button'
import FormField from '../contact/FormField'
import RequestSummary from './RequestSummary'
import RoomSummary from './RoomSummary'

// Values passed in the URL by the home and room pages
const initialValues = (params) => ({
  name: '',
  email: '',
  phone: '',
  room: getRoomBySlug(params.get('room'))?.slug ?? '',
  checkIn: params.get('checkIn') ?? '',
  checkOut: params.get('checkOut') ?? '',
  guests: params.get('guests') ?? '2',
  requests: '',
})

function ReservationForm({ params }) {
  const [values, setValues] = useState(() => initialValues(params))
  const [errors, setErrors] = useState({})
  const [step, setStep] = useState('form') // 'form' | 'summary' | 'editing'
  const [today] = useState(() => toDateValue(new Date()))
  const room = getRoomBySlug(values.room)

  const handleChange = ({ target: { name, value } }) => {
    const next = { ...values, [name]: value }
    setValues(next)
    // Recheck only fields already showing an error, including ones that depend on this change
    const found = validateReservation(next, today)
    setErrors((shown) =>
      Object.fromEntries(Object.keys(shown).filter((key) => found[key]).map((key) => [key, found[key]])),
    )
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const found = validateReservation(values, toDateValue(new Date()))
    setErrors(found)
    const [firstInvalid] = Object.keys(found)
    if (firstInvalid) event.currentTarget.elements[firstInvalid].focus()
    else setStep('summary')
  }

  const field = (name) => ({ name, value: values[name], error: errors[name], onChange: handleChange })

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_1fr]">
      {step === 'summary' ? (
        <RequestSummary values={values} onEdit={() => setStep('editing')} />
      ) : (
        <form noValidate onSubmit={handleSubmit} className="grid content-start gap-5 sm:grid-cols-2">
          <FormField label="Full name" autoComplete="name" autoFocus={step === 'editing'} {...field('name')} />
          <FormField label="Email" type="email" autoComplete="email" {...field('email')} />
          <FormField label="Phone number" type="tel" autoComplete="tel" {...field('phone')} />
          <FormField label="Room" as="select" {...field('room')}>
            <option value="">Choose a room</option>
            {rooms.map(({ slug, name }) => (
              <option key={slug} value={slug}>{name}</option>
            ))}
          </FormField>
          <FormField label="Check-in date" type="date" min={today} {...field('checkIn')} />
          <FormField label="Check-out date" type="date" min={nextDay(values.checkIn || today)} {...field('checkOut')} />
          <FormField label="Number of guests" type="number" inputMode="numeric" min="1" max={room?.guests ?? largestCapacity} {...field('guests')} />
          <div className="sm:col-span-2">
            <FormField label="Additional requests (optional)" as="textarea" rows={4} maxLength={500} required={false} {...field('requests')} />
          </div>
          <Button type="submit" className="sm:justify-self-start">Review request</Button>
        </form>
      )}
      <RoomSummary room={room} />
    </div>
  )
}

export default ReservationForm
