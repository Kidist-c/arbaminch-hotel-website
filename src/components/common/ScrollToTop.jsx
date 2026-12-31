import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router'

function ScrollToTop() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    // POP means Back or Forward, where the browser keeps its own position
    if (navigationType !== 'POP') window.scrollTo(0, 0)
  }, [pathname, navigationType])

  return null
}

export default ScrollToTop
