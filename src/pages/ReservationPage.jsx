import { useSearchParams } from 'react-router'
import Container from '../components/common/Container'
import PageIntro from '../components/common/PageIntro'
import ReservationForm from '../components/reservation/ReservationForm'

function ReservationPage() {
  const [searchParams] = useSearchParams()

  return (
    <>
      <PageIntro title="Request a Stay" description="Tell us when you would like to visit, then review your request." />
      <Container className="pb-20">
        <p className="mt-6 border-l-4 border-gold bg-white p-4 text-sm leading-relaxed">
          <strong>Demo mode.</strong> This is a concept hotel. Nothing is booked or paid for,
          availability is not checked, and this site does not send or save your details.
        </p>
        {/* A new query string starts a fresh form */}
        <ReservationForm key={searchParams.toString()} params={searchParams} />
      </Container>
    </>
  )
}

export default ReservationPage
