import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'

// New pages start at the top; Back and Forward return to the saved position
function ScrollManager() {
  const { key, pathname } = useLocation()
  const navigationType = useNavigationType()
  const positions = useRef(new Map())

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
  }, [])

  useLayoutEffect(() => {
    const saved = positions.current
    window.scrollTo(0, navigationType === 'POP' ? (saved.get(key) ?? 0) : 0)
    const remember = () => saved.set(key, window.scrollY)
    window.addEventListener('scroll', remember, { passive: true })
    return () => window.removeEventListener('scroll', remember)
  }, [key, pathname, navigationType])

  return null
}

export default ScrollManager
