import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Phone, Clock, Scissors, ExternalLink, Star, Share2 } from 'lucide-react'

type FooterProps = {
  onBookClick: () => void
}

export default function Footer({ onBookClick }: FooterProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="dark-hex-pattern">
      <div
        className="border-t"
        style={{ borderColor: 'rgba(201,168,76,0.2)' }}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #c9a84c, #e8c97a)', boxShadow: '0 0 12px rgba(201,168,76,0.4)' }}
              >
                <Scissors size={18} className="text-[#0d1f4a]" />
              </div>
              <div>
                <p className="text-white font-bold tracking-wider text-sm" style={{ fontFamily: 'Georgia, serif' }}>
                  GLAM STUDIOS
                </p>
                <p className="text-[#c9a84c] text-[10px] tracking-[0.2em]">MADHURAWADA</p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5">
              Visakhapatnam's premier unisex salon. Expert styling, skincare, and beauty services in a
              luxurious, peaceful atmosphere.
            </p>
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill={i < 4 ? '#c9a84c' : 'none'} color="#c9a84c" className={i === 4 ? 'opacity-60' : ''} />
              ))}
              <span className="text-[#c9a84c] font-bold text-sm ml-1">4.8</span>
              <span className="text-white/40 text-xs ml-1">· 539+ reviews</span>
            </div>
            <div className="flex gap-3">
              {[
                { Icon: Share2, href: '#' },
                { Icon: Phone, href: 'tel:09849907675' },
                { Icon: MapPin, href: 'https://www.google.com/maps/search/Glam+Studios+Madhurawada' },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white/50 hover:text-[#c9a84c] transition-all duration-300 hover:scale-110"
                  style={{
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p
              className="text-[#c9a84c] text-xs font-bold tracking-[0.2em] uppercase mb-5"
            >
              Quick Links
            </p>
            <nav className="flex flex-col gap-2.5">
              {['About', 'Services', 'Gallery', 'Awards', 'Contact'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-white/50 hover:text-[#c9a84c] transition-colors text-sm flex items-center gap-2 group"
                >
                  <span
                    className="w-4 h-px transition-all duration-300 group-hover:w-6"
                    style={{ background: '#c9a84c' }}
                  />
                  {link}
                </a>
              ))}
            </nav>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="text-[#c9a84c] text-xs font-bold tracking-[0.2em] uppercase mb-5">
              Contact Us
            </p>
            <div className="flex flex-col gap-4">
              <a
                href="https://maps.app.goo.gl/example"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-white/50 hover:text-white/80 transition-colors group"
              >
                <MapPin size={16} className="text-[#c9a84c] flex-shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">
                  Plot No 719 A, above Apollo Pharmacy, Madhurawada, Visakhapatnam, Andhra Pradesh
                </span>
              </a>
              <a
                href="tel:09849907675"
                className="flex items-center gap-3 text-white/50 hover:text-[#c9a84c] transition-colors group"
              >
                <Phone size={16} className="text-[#c9a84c]" />
                <div>
                  <span className="text-sm block">098499 07675</span>
                  <span className="text-xs text-white/30">8332 821 619</span>
                </div>
              </a>
              <div className="flex items-start gap-3 text-white/50">
                <Clock size={16} className="text-[#c9a84c] flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p>Mon – Sat: 10:00 AM – 8:00 PM</p>
                  <p>Sunday: 10:00 AM – 7:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <p className="text-[#c9a84c] text-xs font-bold tracking-[0.2em] uppercase mb-5">
              Find Us
            </p>
            <a
              href="https://www.google.com/maps/search/Glam+Studios+Madhurawada+Visakhapatnam"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl overflow-hidden relative group mb-4"
              style={{
                border: '1px solid rgba(201,168,76,0.25)',
                boxShadow: '0 0 15px rgba(201,168,76,0.1)',
              }}
            >
              <div
                className="h-32 flex items-center justify-center relative"
                style={{
                  background: 'linear-gradient(135deg, #0d1f4a, #1a3a6b)',
                }}
              >
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Ccircle cx='20' cy='20' r='1' fill='%23c9a84c'/%3E%3C/svg%3E")`,
                  }}
                />
                <div className="text-center relative z-10">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2"
                    style={{ background: 'linear-gradient(135deg, #c9a84c, #e8c97a)', boxShadow: '0 0 20px rgba(201,168,76,0.5)' }}
                  >
                    <MapPin size={18} className="text-[#0d1f4a]" />
                  </div>
                  <p className="text-white/80 text-xs font-medium">Madhurawada</p>
                  <p className="text-white/40 text-xs">Visakhapatnam</p>
                </div>
              </div>
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'rgba(13,31,74,0.7)' }}
              >
                <div className="flex items-center gap-2 text-[#c9a84c] font-semibold text-sm">
                  <ExternalLink size={14} />
                  Open in Maps
                </div>
              </div>
            </a>
            <button
              onClick={onBookClick}
              className="w-full py-3 rounded-xl font-bold text-[#0d1f4a] text-sm transition-all duration-300 hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #c9a84c, #e8c97a)',
                boxShadow: '0 0 20px rgba(201,168,76,0.3)',
              }}
            >
              Book Appointment
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
        >
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Glam Studios Madhurawada. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">
            Hair · Makeup · Skin · Nails · Unisex Salon
          </p>
        </motion.div>
      </div>
    </section>
  )
}
