import { useParams } from 'react-router'
import { rooms } from '../data/rooms'
import PlaceholderPage from './PlaceholderPage'

function RoomDetailsPage() {
  const { slug } = useParams()
  const room = rooms.find((item) => item.slug === slug)

  return <PlaceholderPage title={room ? room.name : 'Room not found'} />
}

export default RoomDetailsPage