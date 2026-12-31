import { useState } from 'react'

function RoomGallery({ room }) {
  const ownPhoto = room.image
    ? [{ src: room.image, alt: room.alt, caption: `${room.name} (illustrative)` }]
    : []
  const photos = [
    ...ownPhoto,
    ...room.surroundings.map((photo) => ({
      ...photo,
      caption: 'Shared hotel space or surroundings, not the room (illustrative)',
    })),
  ]
  const [selected, setSelected] = useState(0)
  const current = photos[selected]

  return (
    <div>
      <figure>
        <img src={current.src} alt={current.alt} className="aspect-5/3 w-full bg-line object-cover" />
        <figcaption aria-live="polite" className="mt-2 text-xs text-muted">
          {current.caption}
        </figcaption>
      </figure>

      <ul className="mt-4 grid grid-cols-4 gap-3">
        {photos.map((photo, index) => (
          <li key={photo.src}>
            <button
              type="button"
              onClick={() => setSelected(index)}
              aria-pressed={index === selected}
              aria-label={`Show photo: ${photo.alt}`}
              className={`block w-full border-2 ${index === selected ? 'border-gold' : 'border-transparent'}`}
            >
              <img src={photo.src} alt="" className="aspect-5/3 w-full object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default RoomGallery
