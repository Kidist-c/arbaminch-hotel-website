import { Link } from 'react-router'
import { formatPrice } from '../../utils/formatPrice'

function RoomSummary({ room }) {
  return (
    <aside aria-label="Selected room" aria-live="polite" className="self-start border border-line bg-white p-6">
      {!room ? (
        <p className="text-sm text-muted">Choose a room to see its details here.</p>
      ) : (
        <>
          {room.image && <img src={room.image} alt={room.alt} className="mb-5 aspect-3/2 w-full object-cover" />}
          <h2 className="font-serif text-3xl text-forest">{room.name}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{room.description}</p>
          <p className="mt-4 text-sm leading-7">
            {room.beds}
            <br />
            Up to {room.guests} guests
            <br />
            {formatPrice(room.price)} per night (illustrative)
          </p>
          <Link to={`/rooms/${room.slug}`} className="mt-3 inline-block py-2 text-sm font-semibold text-forest underline">
            View room details
          </Link>
        </>
      )}
    </aside>
  )
}

export default RoomSummary
