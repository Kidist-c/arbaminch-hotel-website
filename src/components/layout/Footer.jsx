import { Link } from 'react-router'
import { navigationLinks } from '../../data/navigation'
import { rooms } from '../../data/rooms'
import Container from '../common/Container'

const year = new Date().getFullYear()

const stayLinks = [
  ...rooms.map((room) => ({ label: room.name, to: `/rooms/${room.slug}` })),
  { label: 'Request a Stay', to: '/reservation' },
]

function LinkColumn({ title, links }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-serif text-xl font-semibold">{title}</h2>
      <ul className="mt-4">
        {links.map(({ label, to }) => (
          <li key={to}>
            <Link to={to} className="inline-block py-1.5 text-sm hover:text-gold focus-visible:outline-white">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="border-t border-gold bg-forest text-white">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-3xl font-semibold">Arba Minch Hotel</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            A concept retreat inspired by the gardens, lakes and hospitality of
            southern Ethiopia.
          </p>
        </div>

        <LinkColumn title="Explore" links={navigationLinks} />
        <LinkColumn title="Your stay" links={stayLinks} />

        <div>
          <h2 className="font-serif text-xl font-semibold">Contact</h2>
          <address className="mt-4 text-sm not-italic leading-7">
            Arba Minch, Ethiopia
            <br />
            Phone: not available in this demo
            <br />
            Email: not available in this demo
          </address>
        </div>
      </Container>

      <Container>
        <div className="flex flex-col gap-3 border-t border-white/20 py-6 text-xs sm:flex-row sm:justify-between">
          <p>© {year} Arba Minch Hotel concept</p>
          <p>Portfolio demo. Not the website of a real hotel; no bookings are taken.</p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
