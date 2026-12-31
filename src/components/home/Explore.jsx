import { Link } from 'react-router'
import Container from '../common/Container'

const places = [
  {
    name: 'Lake Chamo',
    text: 'A Rift Valley lake south of Arba Minch, known for boat trips and sightings of crocodiles, hippos and water birds.',
    image: '/images/lake-mountains.png',
    alt: 'Blue lake with a small island and mountains behind',
  },
  {
    name: 'Nech Sar National Park',
    text: 'A park beside Arba Minch, taking in parts of Lakes Abaya and Chamo, forest and the pale grass plains behind its name.',
    image: '/images/wildlife.png',
    alt: 'Antelope with spiral horns standing in tall grass',
  },
]

function Explore() {
  return (
    <section aria-labelledby="explore-title" className="bg-forest py-20 text-white sm:py-28">
      <Container>
        <h2 id="explore-title" className="max-w-3xl font-serif text-4xl font-medium sm:text-5xl">
          Explore Arba Minch
        </h2>
        <p className="mt-6 max-w-xl leading-loose">
          Between two lakes and the highlands of southern Ethiopia, the landscape
          invites you out for the day.
        </p>

        {places.map((place, index) => (
          <article key={place.name} className="mt-16 grid items-center gap-8 md:grid-cols-12 md:gap-12">
            <img
              src={place.image}
              alt={place.alt}
              loading="lazy"
              className={`aspect-3/2 w-full object-cover md:col-span-7 ${index % 2 ? 'md:order-last' : ''}`}
            />
            <div className="border-t border-gold pt-6 md:col-span-5">
              <h3 className="font-serif text-4xl">{place.name}</h3>
              <p className="mt-4 leading-loose">{place.text}</p>
            </div>
          </article>
        ))}

        <p className="mt-6 text-xs">
          Images are illustrative and are not photographs of these places. Check local
          conditions and access before visiting.
        </p>
        <Link
          to="/reservation"
          className="rounded-full mt-10 inline-block bg-gold px-8 py-4 text-sm font-semibold text-forest transition-colors hover:bg-white focus-visible:outline-white"
        >
          Plan Your Stay
        </Link>
      </Container>
    </section>
  )
}

export default Explore
