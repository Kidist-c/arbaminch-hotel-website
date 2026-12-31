import BookingBar from '../components/booking/BookingBar'
import FeaturedRooms from '../components/home/FeaturedRooms'
import Hero from '../components/home/Hero'
import Welcome from '../components/home/Welcome'

function HomePage() {
  return (
    <>
      <Hero />
      <BookingBar />
      <Welcome />
      <FeaturedRooms />
    </>
  )
}

export default HomePage