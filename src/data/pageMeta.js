import { getRoomBySlug } from './rooms'

const pages = {
  '/': ['Concept Retreat in Southern Ethiopia', 'A concept hotel website inspired by Arba Minch, its forests and Rift Valley lakes.'],
  '/rooms': ['Rooms & Suites', 'Browse the rooms and suites of the Arba Minch Hotel concept.'],
  '/gallery': ['Gallery', 'Illustrative images of the rooms, dining and surroundings.'],
  '/about': ['About', 'The story and hospitality philosophy behind the concept hotel.'],
  '/contact': ['Contact', 'Demo contact form and placeholder details for the concept hotel.'],
  '/reservation': ['Request a Stay', 'Try the demo reservation request. Nothing is booked or sent.'],
}

export function getPageMeta(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (pages[path]) return { title: pages[path][0], description: pages[path][1] }
  const room = path.startsWith('/rooms/') && getRoomBySlug(path.slice(7))
  if (room) return { title: room.name, description: room.description }
  return { title: 'Page Not Found', description: 'This page does not exist.', noindex: true }
}
