import Button from '../common/Button'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'

const photos = [
  { src: 'garden-path', alt: 'Paved path through a flowering tropical garden', layout: 'col-span-2 md:row-span-2' },
  { src: 'reception', alt: 'Marble reception desk under three pendant lamps', layout: '' },
  { src: 'local-cuisine', alt: 'Plate of grilled fish, rice and salad with juice', layout: '' },
  { src: 'restaurant', alt: 'Dining room with set tables and large windows', layout: 'col-span-2' },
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
        <ul className="mt-12 grid auto-rows-[9rem] grid-cols-2 gap-3 md:auto-rows-[14rem] md:grid-cols-4 md:gap-4">
          {photos.map(({ src, alt, layout }) => (
            <li key={src} className={`group overflow-hidden ${layout}`}>
              <img
                src={`/images/${src}.png`}
                alt={alt}
                loading="lazy"
                className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
              />
            </li>
          ))}
        </ul>
        <Button to="/gallery" variant="outline" className="mt-10">
          View the Gallery
        </Button>
      </Container>
    </section>
  )
}

export default GalleryPreview
