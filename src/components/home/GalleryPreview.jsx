import Button from '../common/Button'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'
import PhotoStrip from './PhotoStrip'

const photos = [
  { src: 'garden-path', alt: 'Paved path through a flowering tropical garden' },
  { src: 'reception', alt: 'Marble reception desk under three pendant lamps' },
  { src: 'local-cuisine', alt: 'Plate of grilled fish, rice and salad with juice' },
  { src: 'terrace-lounge', alt: 'Terrace lounge overlooking a lake and mountains at sunset' },
  { src: 'waterfall', alt: 'Wide waterfall dropping into a pool surrounded by forest' },
  { src: 'restaurant', alt: 'Dining room with set tables and large windows' },
]

function GalleryPreview() {
  return (
    <section aria-labelledby="gallery-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="gallery-title"
          title="Moments from the retreat"
          description="Illustrative images of the spaces we imagined."
        />
        <PhotoStrip photos={photos} />
        <Button to="/gallery" variant="outline" className="mt-10">
          View the Gallery
        </Button>
      </Container>
    </section>
  )
}

export default GalleryPreview
