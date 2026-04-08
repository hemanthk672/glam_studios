import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Awards from './components/Awards'
import Footer from './components/Footer'
import BookingModal from './components/BookingModal'

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false)

  return (
    <div className="w-full overflow-x-hidden">
      <Navbar onBookClick={() => setBookingOpen(true)} />
      <Hero onBookClick={() => setBookingOpen(true)} />
      <About />
      <Services onBookClick={() => setBookingOpen(true)} />
      <Gallery />
      <Awards />
      <Footer onBookClick={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  )
}
