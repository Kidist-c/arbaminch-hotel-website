import Button from '../common/Button'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'

function Welcome() {
  return (
    <section aria-labelledby="welcome-title" className="py-20 sm:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading id="welcome-title" title="Welcome to Arba Minch Hotel" />
          <p className="mt-6 max-w-lg leading-loose text-muted">
            We imagined a place where the day moves at an easier pace: coffee in the
            garden, an unhurried meal, and a quiet room to return to.
          </p>
          <p className="mt-4 max-w-lg leading-loose text-muted">
            Arba Minch Hotel is a fictional concept, shaped by the greenery, lakes and
            hospitality of southern Ethiopia.
          </p>
          <Button to="/about" variant="outline" className="mt-8">
            Learn More
          </Button>
        </div>
        <figure>
          <img
            src="/images/hotel-exterior.png"
            alt="Three-storey hotel with warmly lit windows and a curved garden driveway"
            width="500"
            height="298"
            loading="lazy"
            className="h-auto w-full"
          />
          <figcaption className="mt-3 text-xs text-muted">
            Illustrative image for a concept hotel.
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}

export default Welcome