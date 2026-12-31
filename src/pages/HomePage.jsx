import BookingBar from '../components/booking/BookingBar'
import Amenities from '../components/home/Amenities'
import Explore from '../components/home/Explore'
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
      <Amenities />
      <Explore />
    </>
  )
}

export default HomePage
