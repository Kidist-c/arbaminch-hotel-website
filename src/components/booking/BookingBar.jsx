import Container from '../common/Container'
import StayForm from './StayForm'

function BookingBar() {
  return (
    <section aria-labelledby="booking-title" className="border-b border-line bg-white py-10">
      <Container>
        <h2 id="booking-title" className="font-serif text-3xl font-semibold text-forest">
          Plan your stay
        </h2>
        <StayForm />
        <p className="mt-4 text-sm text-muted">
          This is a demo. Availability is not checked and nothing is sent or booked.
        </p>
      </Container>
    </section>
  )
}

export default BookingBar