import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'

const buttonClass =
  'rounded-full flex size-12 items-center justify-center border border-white/40 text-white hover:bg-white hover:text-forest focus-visible:outline-white'

// Smallest horizontal finger movement, in pixels, that counts as a swipe
const SWIPE_DISTANCE = 50

function Lightbox({ photos, index, onChange, onClose }) {
  const dialogRef = useRef(null)
  const touchStart = useRef(null)
  const photo = photos[index]
  const hasMany = photos.length > 1

  // showModal() traps focus, blocks the page behind and closes on Escape
  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal()
  }, [])

  // Closing through the dialog returns focus to the thumbnail that opened it
  const close = () => dialogRef.current.close()

  // The remainder wraps the last photo round to the first, and the reverse
  const step = (amount) => onChange((index + amount + photos.length) % photos.length)

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') step(-1)
    if (event.key === 'ArrowRight') step(1)
  }

  const handleTouchStart = (event) => {
    // Two fingers means pinch-zoom, not a swipe
    const [touch] = event.touches
    touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
  }

  const handleTouchEnd = (event) => {
    if (!touchStart.current || !hasMany) return
    const dx = event.changedTouches[0].clientX - touchStart.current.x
    const dy = event.changedTouches[0].clientY - touchStart.current.y
    touchStart.current = null
    if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photo viewer"
      onClose={onClose}
      onKeyDown={handleKeyDown}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-charcoal text-white motion-safe:animate-fade"
    >
      <div className="flex h-full flex-col gap-4 p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <p aria-live="polite" className="text-sm">
            {index + 1} of {photos.length}
            <span className="sr-only">: {photo.alt}</span>
          </p>
          <button type="button" onClick={close} aria-label="Close photo viewer" className={buttonClass}>
            <X aria-hidden="true" />
          </button>
        </div>

        <figure
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3"
        >
          {/* The key restarts the fade for each new photo */}
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            className="min-h-0 w-full max-w-4xl flex-1 object-contain motion-safe:animate-fade"
          />
          <figcaption className="max-w-xl text-center text-sm [@media(max-height:500px)]:sr-only">{photo.alt}</figcaption>
        </figure>

        {hasMany && (
          <div className="flex justify-center gap-4">
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={buttonClass}>
              <ChevronLeft aria-hidden="true" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className={buttonClass}>
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </dialog>
  )
}

export default Lightbox
