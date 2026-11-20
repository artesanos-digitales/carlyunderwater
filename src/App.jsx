import { useState } from 'react'
import './index.css'
import Navbar from './components/Navbar'
import DepthIndicator from './components/DepthIndicator'
import Hero from './components/Hero'
import Experiences from './components/Experiences'
import Products from './components/Products'
import Quiz from './components/Quiz'
import Gallery from './components/Gallery'
import Booking from './components/Booking'
import BookingModal from './components/BookingModal'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import CartButton from './components/CartButton'
import CartModal from './components/CartModal'
import { CartProvider } from './context/CartContext'

export default function App() {
  const [bookingModal, setBookingModal] = useState({ isOpen: false, service: '', subtitle: '', price: '' })

  const openBookingModal = (service, price, subtitle = '') => {
    setBookingModal({ isOpen: true, service, subtitle, price })
  }

  const closeBookingModal = () => {
    setBookingModal({ isOpen: false, service: '', subtitle: '', price: '' })
  }

  return (
    <CartProvider>
      <Navbar />
      <DepthIndicator />
      <Hero />
      <Experiences onReserve={openBookingModal} />
      <Products />
      <Quiz />
      <Gallery />
      <Booking />
      <BookingModal
        isOpen={bookingModal.isOpen}
        onClose={closeBookingModal}
        serviceName={bookingModal.service}
        serviceSubtitle={bookingModal.subtitle}
        servicePrice={bookingModal.price}
      />
      <FAQ />
      <Footer />
      <CartButton />
      <CartModal />
    </CartProvider>
  )
}
