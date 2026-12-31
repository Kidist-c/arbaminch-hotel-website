import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { navigationLinks } from '../../data/navigation'
import Container from '../common/Container'
import MobileMenu from './MobileMenu'

function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const buttonRef = useRef(null)
  const closeMenu = () => setIsOpen(false)

  useEffect(() => {
    if (!isOpen) return

    const desktop = window.matchMedia('(min-width: 1024px)')
    const close = () => setIsOpen(false)
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        close()
        buttonRef.current.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    desktop.addEventListener('change', close)
    window.addEventListener('popstate', close)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      desktop.removeEventListener('change', close)
      window.removeEventListener('popstate', close)
    }
  }, [isOpen])

  // Close the menu when keyboard focus moves out of the header
  const handleBlur = (event) => {
    const next = event.relatedTarget
    if (next && !event.currentTarget.contains(next)) closeMenu()
  }

  return (
    <header onBlur={handleBlur} className="sticky top-0 z-50 border-b border-line bg-cream">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link to="/" onClick={closeMenu} className="leading-none text-forest">
          <span className="block font-serif text-[1.75rem] font-semibold">Arba Minch</span>
          <span className="mt-1 block font-serif text-base italic text-muted">Hotel</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-8">
            {navigationLinks.map(({ label, to }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `block border-b py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border-gold text-forest'
                        : 'border-transparent text-muted hover:text-forest'
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/reservation"
            onClick={closeMenu}
            className="rounded-full hidden border border-forest px-5 py-3 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-white sm:block"
          >
            Request a Stay
          </Link>
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label="Menu"
            className="rounded-full flex size-11 items-center justify-center text-forest lg:hidden"
          >
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </Container>

      <MobileMenu isOpen={isOpen} onClose={closeMenu} />
    </header>
  )
}

export default Header