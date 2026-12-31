import { useState } from 'react'
import Container from '../components/common/Container'
import Lightbox from '../components/gallery/Lightbox'
import { galleryCategories, galleryPhotos } from '../data/gallery'

function GalleryPage() {
  const [category, setCategory] = useState('All')
  const [openIndex, setOpenIndex] = useState(null)

  // Worked out on each render, so it never gets out of step with the category
  const photos =
    category === 'All' ? galleryPhotos : galleryPhotos.filter((photo) => photo.category === category)

  return (
    <Container className="py-16 sm:py-24">
      <h1 className="font-serif text-5xl font-medium text-forest sm:text-6xl">Gallery</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        Illustrative images of a concept hotel and the landscapes that inspired it.
      </p>

      <div role="group" aria-label="Filter photos" className="mt-10 flex flex-wrap gap-3">
        {galleryCategories.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setCategory(name)}
            aria-pressed={name === category}
            className={`rounded-full min-h-11 border px-5 text-sm font-semibold transition-colors ${
              name === category
                ? 'border-forest bg-forest text-white'
                : 'border-line text-forest hover:border-forest'
            }`}
          >
            {name}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        Showing {photos.length} photos
      </p>

      {/* The key replays the fade when the category changes */}
      <ul key={category} className="mt-8 grid grid-cols-2 gap-3 motion-safe:animate-fade md:grid-cols-3 md:gap-4">
        {photos.map((photo, index) => (
          <li key={photo.src}>
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-haspopup="dialog"
              aria-label={`Enlarge photo: ${photo.alt}`}
              className="group block aspect-4/3 w-full overflow-hidden bg-line"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      {openIndex !== null && (
        <Lightbox
          photos={photos}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </Container>
  )
}

export default GalleryPage
