import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { getPageMeta } from '../../data/pageMeta'

function PageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const { title, description, noindex } = getPageMeta(pathname)
    document.title = `${title} | Arba Minch Hotel`
    document.querySelector('meta[name="description"]').content = description
    document.querySelector('meta[name="robots"]').content = noindex ? 'noindex' : 'index, follow'
  }, [pathname])

  return null
}

export default PageMeta
