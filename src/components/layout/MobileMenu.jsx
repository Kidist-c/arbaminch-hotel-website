import { Link, NavLink } from 'react-router'
import { navigationLinks } from '../../data/navigation'

function MobileMenu({ isOpen, onClose }) {
  return (
    <nav
      id="mobile-menu"
      aria-label="Mobile"
      className={`absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-line bg-cream transition-[opacity,translate,visibility] duration-300 ease-out lg:hidden ${
        isOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
      }`}
    >
      <ul className="px-5 py-4 sm:px-8">
        {navigationLinks.map(({ label, to }) => (
          <li key={to} className="border-b border-line">
            <NavLink
              to={to}
              end={to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `block border-l-2 py-3 pl-4 font-serif text-2xl ${
                  isActive ? 'border-gold text-forest' : 'border-transparent text-charcoal'
                }`
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="px-5 pb-6 sm:hidden">
        <Link
          to="/reservation"
          onClick={onClose}
          className="rounded-full block bg-forest py-3.5 text-center text-sm font-semibold text-white"
        >
          Request a Stay
        </Link>
      </div>
    </nav>
  )
}

export default MobileMenu