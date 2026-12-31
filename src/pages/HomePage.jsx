import BookingBar from '../components/booking/BookingBar'
import Amenities from '../components/home/Amenities'
import Explore from '../components/home/Explore'
import FeaturedRooms from '../components/home/FeaturedRooms'
import FinalCta from '../components/home/FinalCta'
import GalleryPreview from '../components/home/GalleryPreview'
import Hero from '../components/home/Hero'
import Testimonials from '../components/home/Testimonials'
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
      <GalleryPreview />
      <Testimonials />
      <FinalCta />
    </>
  )
}

export default HomePage
