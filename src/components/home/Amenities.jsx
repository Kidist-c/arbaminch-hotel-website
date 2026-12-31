import { amenities } from '../../data/amenities'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'

function Amenities() {
  return (
    <section aria-labelledby="amenities-title" className="border-t border-line bg-white py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            id="amenities-title"
            title="At the hotel"
            description="These amenities are part of our fictional concept, not services you can book."
          />
          <img
            src="/images/swimming-pool.png"
            alt="Outdoor pool with loungers, umbrellas and palm trees"
            loading="lazy"
            className="mt-10 aspect-10/7 w-full object-cover"
          />
          <p className="mt-3 text-xs text-muted">Illustrative image.</p>
        </div>

        <ul className="self-center">
          {amenities.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-5 border-b border-line py-6">
              <Icon size={24} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-gold" />
              <div>
                <h3 className="font-serif text-2xl font-semibold text-forest">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

export default Amenities
