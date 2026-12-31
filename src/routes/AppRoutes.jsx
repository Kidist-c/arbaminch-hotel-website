import { Route, Routes } from 'react-router'
import Layout from '../components/layout/Layout'
import PlaceholderPage from '../pages/PlaceholderPage'
import HomePage from '../pages/HomePage'
import RoomDetailsPage from '../pages/RoomDetailsPage'
import ReservationPage from '../pages/ReservationPage'
import RoomsPage from '../pages/RoomsPage'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="rooms" element={<RoomsPage />} />
        <Route path="rooms/:slug" element={<RoomDetailsPage />} />
        <Route path="gallery" element={<PlaceholderPage title="Gallery" />} />
        <Route path="about" element={<PlaceholderPage title="About" />} />
        <Route path="contact" element={<PlaceholderPage title="Contact" />} />
        <Route path="reservation" element={<ReservationPage />} />
        <Route path="*" element={<PlaceholderPage title="Page not found" />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes