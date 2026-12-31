import { Link, useParams } from 'react-router'
import StayForm from '../components/booking/StayForm'
import Button from '../components/common/Button'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import RoomGallery from '../components/rooms/RoomGallery'
import RoomGrid from '../components/rooms/RoomGrid'
import { getRelatedRooms, getRoomBySlug } from '../data/rooms'
import { formatPrice } from '../utils/formatPrice'

function RoomNotFound() {
  return (
    <Container className="py-24">
      <h1 className="font-serif text-5xl text-forest">Room not found</h1>
      <p className="mt-4 text-muted">
        We could not find that room. The link may be old or mistyped.
      </p>
      <Button to="/rooms" className="mt-8">
        View all rooms
      </Button>
    </Container>
  )
}

function RoomDetails({ room }) {
  const { slug, name, details, price, guests, beds, amenities } = room

  return (
    <>
      <Container className="py-12 sm:py-16">
        <Link to="/rooms" className="inline-block py-2 text-sm font-semibold text-forest underline underline-offset-8">
          All rooms
        </Link>
        <h1 className="mt-4 font-serif text-5xl font-medium text-forest sm:text-6xl">{name}</h1>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="min-w-0">
            <RoomGallery room={room} />
            <p className="mt-8 leading-relaxed">{details}</p>

            <h2 className="mt-10 font-serif text-3xl text-forest">Capacity</h2>
            <p className="mt-3">
              Up to {guests} guests, {beds}
            </p>

            <h2 className="mt-10 font-serif text-3xl text-forest">Amenities</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {amenities.map((amenity) => (
                <li key={amenity} className="border-b border-line py-2">
                  {amenity}
                </li>
              ))}
            </ul>
          </div>

          <aside aria-labelledby="request-title" className="self-start border border-line bg-white p-6">
            <p>
              <span className="font-serif text-4xl font-semibold text-forest">{formatPrice(price)}</span>{' '}
              <span className="text-sm text-muted">per night</span>
            </p>
            <p className="mt-2 text-sm text-muted">Illustrative price for a concept hotel.</p>
            <h2 id="request-title" className="mt-6 font-serif text-3xl text-forest">
              Request this room
            </h2>
            <StayForm roomSlug={slug} maxGuests={guests} submitLabel="Request Reservation" stacked />
            <p className="mt-4 text-sm text-muted">
              Demo only. Availability is not checked and nothing is sent or booked.
            </p>
          </aside>
        </div>
      </Container>

      <section aria-labelledby="related-title" className="border-t border-line py-16 sm:py-24">
        <Container>
          <SectionHeading id="related-title" title="Other rooms" />
          <RoomGrid rooms={getRelatedRooms(room)} className="mt-12 lg:grid-cols-3" />
        </Container>
      </section>
    </>
  )
}

function RoomDetailsPage() {
  const { slug } = useParams()
  const room = getRoomBySlug(slug)

  // The key resets the gallery and form when moving from one room to another
  return room ? <RoomDetails key={room.slug} room={room} /> : <RoomNotFound />
}

export default RoomDetailsPage
