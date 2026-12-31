import { Outlet, useLocation } from 'react-router'
import ScrollManager from '../common/ScrollManager'
import PageMeta from '../common/PageMeta'
import Footer from './Footer'
import Header from './Header'

function Layout() {
  const { pathname } = useLocation()

  return (
    <>
      <ScrollManager />
      <PageMeta />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-forest focus:px-4 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <div key={pathname} className="motion-safe:animate-fade">
          <Outlet />
        </div>
      </main>
      <Footer />
    </>
  )
}

export default Layout
