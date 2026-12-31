import { rooms } from '../../data/rooms'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'
import RoomGrid from '../rooms/RoomGrid'

function FeaturedRooms() {
  return (
    <section aria-labelledby="rooms-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="rooms-title"
          title="Rooms & Suites"
          description="Choose the space that suits your stay. All rooms and prices are illustrative, as this is a concept hotel."
        />
        <RoomGrid rooms={rooms} className="mt-12 xl:grid-cols-4" />
      </Container>
    </section>
  )
}

export default FeaturedRooms