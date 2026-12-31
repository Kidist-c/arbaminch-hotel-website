import { Link } from 'react-router'
import { formatPrice } from '../../utils/formatPrice'

function RoomCard({ room }) {
  const { slug, name, description, price, guests, beds, amenities, image, alt } = room

  return (
    <article className="group flex h-full flex-col">
      <div className="aspect-5/3 overflow-hidden bg-line">
        {image ? (
          <img
            src={image}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
          />
        ) : (
          <p className="flex h-full items-center justify-center text-sm text-charcoal">
            Photo coming soon
          </p>
        )}
      </div>

      <h3 className="mt-5 font-serif text-2xl font-semibold text-forest">{name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
      <p className="mt-4 text-sm font-medium">
        Up to {guests} guests, {beds}
      </p>
      <ul aria-label="Amenities" className="mt-2 text-sm leading-6 text-muted">
        {amenities.map((amenity) => (
          <li key={amenity}>{amenity}</li>
        ))}
      </ul>

      <div className="mt-auto pt-5">
        <p className="border-t border-line pt-4">
          <span className="font-serif text-2xl font-semibold text-forest">
            {formatPrice(price)}
          </span>{' '}
          <span className="text-sm text-muted">per night (sample)</span>
        </p>
        <Link
          to={`/rooms/${slug}`}
          className="mt-3 inline-block py-2 text-sm font-semibold text-forest underline decoration-gold underline-offset-8 hover:decoration-forest"
        >
          View details<span className="sr-only"> of {name}</span>
        </Link>
      </div>
    </article>
  )
}

export default RoomCard