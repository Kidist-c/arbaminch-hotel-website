import Container from '../components/common/Container'
import FinalCta from '../components/home/FinalCta'
import RoomGrid from '../components/rooms/RoomGrid'
import { rooms } from '../data/rooms'

function RoomsPage() {
  return (
    <>
      <Container className="py-16 sm:py-24">
        <h1 className="font-serif text-5xl font-medium text-forest sm:text-6xl">Rooms & Suites</h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          {rooms.length} ways to stay. All rooms and prices are illustrative, as this is a concept hotel.
        </p>
        <h2 className="sr-only">All rooms</h2>
        <RoomGrid rooms={rooms} className="mt-12 xl:grid-cols-4" />
      </Container>
      <FinalCta />
    </>
  )
}

export default RoomsPage
