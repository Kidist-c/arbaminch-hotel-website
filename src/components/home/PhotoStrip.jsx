import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef, useState } from 'react'

const buttonClass =
  'flex size-12 items-center justify-center rounded-full border border-forest text-forest transition hover:bg-forest hover:text-white active:scale-95'

// Touch and trackpads scroll natively; a mouse can drag; buttons and arrow keys also work
function PhotoStrip({ photos }) {
  const stripRef = useRef(null)
  const drag = useRef(null)
  const [isDragging, setIsDragging] = useState(false)

  const move = (direction) => {
    const strip = stripRef.current
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    strip.scrollBy({ left: direction * strip.clientWidth * 0.8, behavior: smooth ? 'smooth' : 'auto' })
  }

  const startDrag = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    drag.current = { x: event.clientX, left: stripRef.current.scrollLeft }
    event.currentTarget.setPointerCapture(event.pointerId)
    setIsDragging(true)
  }

  const onDrag = (event) => {
    if (drag.current) stripRef.current.scrollLeft = drag.current.left - (event.clientX - drag.current.x)
  }

  const endDrag = () => {
    drag.current = null
    setIsDragging(false)
  }

  return (
    <div className="mt-12">
      <ul
        ref={stripRef}
        tabIndex={0}
        aria-label="Photos, scroll sideways to see more"
        onPointerDown={startDrag}
        onPointerMove={onDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`flex gap-4 overflow-x-auto pb-4 select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab snap-x snap-mandatory'}`}
      >
        {photos.map(({ src, alt }) => (
          <li key={src} className="w-[80%] shrink-0 snap-start overflow-hidden rounded-2xl sm:w-[45%] lg:w-[36%]">
            <img src={`/images/${src}.png`} alt={alt} loading="lazy" draggable="false" className="aspect-4/3 w-full object-cover" />
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => move(-1)} aria-label="Scroll photos back" className={buttonClass}>
          <ChevronLeft aria-hidden="true" />
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Scroll photos forward" className={buttonClass}>
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export default PhotoStrip
