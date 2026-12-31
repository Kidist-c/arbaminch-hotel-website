import { useSearchParams } from 'react-router'
import Container from '../components/common/Container'

function ReservationPage() {
  const [searchParams] = useSearchParams()

  return (
    <Container className="py-24">
      <h1 className="font-serif text-5xl text-forest">Request a Stay</h1>
      {searchParams.has('checkIn') && (
        <p className="mt-6">
          Check-in {searchParams.get('checkIn')}, check-out {searchParams.get('checkOut')},
          guests: {searchParams.get('guests')}
        </p>
      )}
      <p className="mt-4 text-muted">
        The full request form comes in Phase 12. Nothing has been sent or booked.
      </p>
    </Container>
  )
}

export default ReservationPage