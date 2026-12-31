import { Link } from 'react-router'
import Container from '../common/Container'

function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="bg-forest py-24 text-center text-white sm:py-32">
      <Container>
        <h2 id="cta-title" className="font-serif text-4xl font-medium sm:text-5xl">
          Your quiet days start here
        </h2>
        <p className="mx-auto mt-5 max-w-md leading-relaxed">
          Choose your dates and try the reservation request. It is a demo, so
          nothing is booked.
        </p>
        <Link
          to="/reservation"
          className="rounded-full mt-9 inline-block bg-gold px-8 py-4 text-sm font-semibold text-forest transition-colors hover:bg-white focus-visible:outline-white"
        >
          Request a Stay
        </Link>
      </Container>
    </section>
  )
}

export default FinalCta
