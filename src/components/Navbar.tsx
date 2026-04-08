import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Scissors, Phone } from 'lucide-react'

type NavbarProps = {
  onBookClick: () => void
}

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#awards', label: 'Awards' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar({ onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0d1f4a]/95 backdrop-blur-lg border-b border-[#c9a84c]/30 shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #c9a84c, #e8c97a)', boxShadow: '0 0 12px rgba(201,168,76,0.5)' }}
              >
                <Scissors size={18} className="text-[#0d1f4a]" />
              </div>
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="text-lg font-bold tracking-wider text-white"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                GLAM STUDIOS
              </span>
              <span className="text-[10px] tracking-[0.2em] text-[#c9a84c] font-medium">
                MADHURAWADA
              </span>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/80 hover:text-[#c9a84c] transition-colors duration-200 tracking-wider uppercase text-xs"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:09849907675"
              className="flex items-center gap-2 text-[#c9a84c] text-sm font-medium hover:text-[#e8c97a] transition-colors"
            >
              <Phone size={14} />
              <span>098499 07675</span>
            </a>
            <button
              onClick={onBookClick}
              className="px-5 py-2.5 text-sm font-semibold text-[#0d1f4a] rounded-full transition-all duration-300 hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #c9a84c, #e8c97a)',
                boxShadow: '0 0 15px rgba(201,168,76,0.4)',
              }}
            >
              Book Now
            </button>
          </div>

          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0d1f4a]/98 backdrop-blur-lg border-t border-[#c9a84c]/20"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-white/80 hover:text-[#c9a84c] transition-colors font-medium tracking-wider uppercase text-sm py-2 border-b border-white/10"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => { setMobileOpen(false); onBookClick() }}
                className="mt-2 py-3 px-6 rounded-full font-semibold text-[#0d1f4a]"
                style={{ background: 'linear-gradient(135deg, #c9a84c, #e8c97a)' }}
              >
                Book Appointment
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
