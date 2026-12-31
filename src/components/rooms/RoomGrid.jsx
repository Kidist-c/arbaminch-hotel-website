import RoomCard from './RoomCard'

function RoomGrid({ rooms, className = '' }) {
  return (
    <ul className={`grid gap-x-8 gap-y-14 md:grid-cols-2 ${className}`}>
      {rooms.map((room) => (
        <li key={room.slug}>
          <RoomCard room={room} />
        </li>
      ))}
    </ul>
  )
}

export default RoomGrid
