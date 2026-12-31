import { Route, Routes } from 'react-router'
import Layout from '../components/layout/Layout'
import PlaceholderPage from '../pages/PlaceholderPage'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<PlaceholderPage title="Home" />} />
        <Route path="rooms" element={<PlaceholderPage title="Rooms & Suites" />} />
        <Route path="gallery" element={<PlaceholderPage title="Gallery" />} />
        <Route path="about" element={<PlaceholderPage title="About" />} />
        <Route path="contact" element={<PlaceholderPage title="Contact" />} />
        <Route path="reservation" element={<PlaceholderPage title="Request a Stay" />} />
        <Route path="*" element={<PlaceholderPage title="Page not found" />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes