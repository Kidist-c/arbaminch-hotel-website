import { Link } from 'react-router'
import Container from '../common/Container'

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-forest text-white">
      <Container className="grid items-center gap-12 py-16 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1fr_1.1fr]">
        <div className="motion-safe:animate-rise">
          <h1
            id="hero-title"
            className="font-serif text-6xl font-medium leading-[0.95] sm:text-7xl xl:text-8xl"
          >
            Where Nature Meets Comfort
          </h1>
          <p className="mt-8 max-w-md border-t border-gold pt-8 leading-relaxed">
            Inspired by Arba Minch, the town of forty springs: a quiet retreat
            between green hills and the lakes of the Rift Valley.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <Link
              to="/reservation"
              className="rounded-full bg-gold px-8 py-4 text-center text-sm font-semibold text-forest transition-colors hover:bg-white focus-visible:outline-white"
            >
              Request a Stay
            </Link>
            <Link
              to="/rooms"
              className="py-2 text-center text-sm font-semibold underline decoration-gold underline-offset-8 hover:decoration-white focus-visible:outline-white"
            >
              Explore the Rooms
            </Link>
          </div>
        </div>

        <figure className="w-full max-w-2xl justify-self-center">
          <img
            src="/images/terrace-lounge.png"
            alt="Terrace lounge with woven lamps and wicker chairs overlooking a lake and mountains at sunset"
            width="502"
            height="298"
            fetchPriority="high"
            className="h-auto w-full"
          />
          <figcaption className="mt-3 text-xs">
            Illustrative image for a concept hotel.
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}

export default Hero