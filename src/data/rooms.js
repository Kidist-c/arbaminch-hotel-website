// Shared hotel photos. These show the property, not the inside of a room.
const hotelPhotos = {
  garden: { src: '/images/garden-path.png', alt: 'Paved path through a flowering hotel garden' },
  lake: { src: '/images/lake-mountains.png', alt: 'Lake with an island and mountains behind it' },
  terrace: { src: '/images/terrace-lounge.png', alt: 'Terrace lounge with wicker chairs overlooking a lake' },
  pool: { src: '/images/swimming-pool.png', alt: 'Outdoor swimming pool with loungers and umbrellas' },
  restaurant: { src: '/images/restaurant.png', alt: 'Restaurant with set tables and woven lamps' },
  lobby: { src: '/images/hotel-lobby.png', alt: 'Hotel lobby with sofas and indoor plants' },
  reception: { src: '/images/reception.png', alt: 'Marble reception desk under pendant lamps' },
}

export const rooms = [
  {
    slug: 'deluxe-garden-room',
    name: 'Deluxe Garden Room',
    description: 'A calm, warm room for slow mornings and restful evenings.',
    price: 3500,
    guests: 2,
    beds: '1 king bed',
    amenities: ['Free Wi-Fi', 'Breakfast', 'Garden access'],
    image: '/images/deluxe-room.png',
    alt: 'Bedroom with a king bed, seating area and large windows',
    details:
      'A king bed and a small seating area make this an easy room for two. Breakfast is included, and the garden is there when you want fresh air.',
    surroundings: [hotelPhotos.garden, hotelPhotos.terrace],
  },
  {
    slug: 'lake-view-suite',
    name: 'Lake View Suite',
    description: 'A spacious suite with a private balcony facing the water.',
    price: 5800,
    guests: 2,
    beds: '1 king bed',
    amenities: ['Private balcony', 'Lake view', 'Breakfast'],
    image: '/images/balcony-view.png',
    alt: 'Balcony with two chairs overlooking a lake at sunset',
    details:
      'More space and a private balcony for watching the light change over the water. Suited to couples who want to linger. Breakfast is included.',
    surroundings: [hotelPhotos.lake, hotelPhotos.terrace],
  },
  {
    slug: 'family-suite',
    name: 'Family Suite',
    description: 'Room for everyone, with a separate space to unwind together.',
    price: 7200,
    guests: 4,
    beds: '1 king and 2 single beds',
    amenities: ['Sitting area', 'Free Wi-Fi', 'Breakfast'],
    details:
      'One king and two single beds for up to four guests, with a sitting area to share at the end of the day. Breakfast and Wi-Fi are included.',
    surroundings: [hotelPhotos.pool, hotelPhotos.garden, hotelPhotos.restaurant],
  },
  {
    slug: 'executive-room',
    name: 'Executive Room',
    description: 'A quiet, practical room for business travelers.',
    price: 4800,
    guests: 2,
    beds: '1 queen bed',
    amenities: ['Work desk', 'Free Wi-Fi', 'Coffee station'],
    details:
      'A queen bed, a work desk and a coffee station, so you can get through your inbox without leaving the room.',
    surroundings: [hotelPhotos.lobby, hotelPhotos.reception, hotelPhotos.restaurant],
  },
]

export const getRoomBySlug = (slug) => rooms.find((room) => room.slug === slug)

// Other rooms, closest in price first
export const getRelatedRooms = (current, limit = 3) =>
  rooms
    .filter((room) => room.slug !== current.slug)
    .sort((a, b) => Math.abs(a.price - current.price) - Math.abs(b.price - current.price))
    .slice(0, limit)
