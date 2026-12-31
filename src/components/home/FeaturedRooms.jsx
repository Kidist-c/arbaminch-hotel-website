import { rooms } from '../../data/rooms'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'
import RoomCard from '../rooms/RoomCard'

function FeaturedRooms() {
  return (
    <section aria-labelledby="rooms-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="rooms-title"
          title="Rooms & Suites"
          description="Choose the space that suits your stay. All rooms and prices are illustrative, as this is a concept hotel."
        />
        <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-4">
          {rooms.map((room) => (
            <li key={room.slug}>
              <RoomCard room={room} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

export default FeaturedRooms