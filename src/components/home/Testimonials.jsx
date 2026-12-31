import { testimonials } from '../../data/testimonials'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'

function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="border-y border-line bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="testimonials-title"
          title="Imagined guest stories"
          description="These are fictional sample reviews written for this concept, not real customer feedback."
        />
        <ul className="mt-12 grid gap-10 md:grid-cols-3">
          {testimonials.map(({ quote, guest }) => (
            <li key={guest} className="border-t border-gold pt-6">
              <figure>
                <blockquote className="font-serif text-2xl leading-snug text-forest">
                  <p>“{quote}”</p>
                </blockquote>
                <figcaption className="mt-4 text-sm text-muted">{guest}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

export default Testimonials
