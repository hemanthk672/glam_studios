import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { X, ZoomIn, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react'

const images = [
  {
    src: 'https://images.pexels.com/photos/3992874/pexels-photo-3992874.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Main styling floor with LED backlit mirrors',
    thumb: 'https://images.pexels.com/photos/3992874/pexels-photo-3992874.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    src: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Luxurious reception area',
    thumb: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    src: 'https://images.pexels.com/photos/3997391/pexels-photo-3997391.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Premium styling chairs',
    thumb: 'https://images.pexels.com/photos/3997391/pexels-photo-3997391.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    src: 'https://images.pexels.com/photos/3766111/pexels-photo-3766111.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Women\'s styling section',
    thumb: 'https://images.pexels.com/photos/3766111/pexels-photo-3766111.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    src: 'https://images.pexels.com/photos/3738348/pexels-photo-3738348.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Professional hair coloring',
    thumb: 'https://images.pexels.com/photos/3738348/pexels-photo-3738348.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    src: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Expert hair styling session',
    thumb: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    src: 'https://images.pexels.com/photos/3755761/pexels-photo-3755761.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Nail art specialty services',
    thumb: 'https://images.pexels.com/photos/3755761/pexels-photo-3755761.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    src: 'https://images.pexels.com/photos/3985349/pexels-photo-3985349.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Bridal makeup studio',
    thumb: 'https://images.pexels.com/photos/3985349/pexels-photo-3985349.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    src: 'https://images.pexels.com/photos/3993335/pexels-photo-3993335.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Spa and treatment rooms',
    thumb: 'https://images.pexels.com/photos/3993335/pexels-photo-3993335.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
]

export default function Gallery() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const openLightbox = (idx: number) => setLightboxIdx(idx)
  const closeLightbox = () => setLightboxIdx(null)

  const prev = () => {
    if (lightboxIdx === null) return
    setLightboxIdx((lightboxIdx - 1 + images.length) % images.length)
  }

  const next = () => {
    if (lightboxIdx === null) return
    setLightboxIdx((lightboxIdx + 1) % images.length)
  }

  return (
    <section id="gallery" className="py-24 navy-hex-pattern">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12" style={{ background: 'linear-gradient(to right, transparent, #c9a84c)' }} />
            <Sparkles size={16} style={{ color: '#c9a84c' }} />
            <span className="text-xs tracking-[0.3em] uppercase font-medium text-[#c9a84c]">
              Ambience
            </span>
            <Sparkles size={16} style={{ color: '#c9a84c' }} />
            <div className="h-px w-12" style={{ background: 'linear-gradient(to left, transparent, #c9a84c)' }} />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-white leading-tight"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Our{' '}
            <span
              style={{
                fontStyle: 'italic',
                background: 'linear-gradient(135deg, #c9a84c 0%, #e8c97a 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Gallery
            </span>
          </h2>
          <p className="text-white/50 mt-4 max-w-xl mx-auto">
            Step inside Glam Studios — click any image to explore in full screen.
          </p>
        </motion.div>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {images.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="break-inside-avoid rounded-2xl overflow-hidden relative group cursor-pointer"
              style={{
                boxShadow: '0 0 20px rgba(255,255,255,0.15), 0 4px 20px rgba(0,0,0,0.3)',
                border: '1px solid rgba(201,168,76,0.2)',
              }}
              onClick={() => openLightbox(i)}
            >
              <img
                src={img.thumb}
                alt={img.alt}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                style={{ background: 'rgba(13,31,74,0.5)' }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    background: 'rgba(201,168,76,0.9)',
                    boxShadow: '0 0 20px rgba(201,168,76,0.5)',
                  }}
                >
                  <ZoomIn size={18} className="text-[#0d1f4a]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.95)' }}
            onClick={closeLightbox}
          >
            <button
              className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center text-white hover:text-[#c9a84c] transition-colors"
              style={{ background: 'rgba(255,255,255,0.1)' }}
              onClick={closeLightbox}
            >
              <X size={20} />
            </button>

            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white hover:text-[#c9a84c] transition-colors"
              style={{ background: 'rgba(255,255,255,0.1)' }}
              onClick={(e) => { e.stopPropagation(); prev() }}
            >
              <ChevronLeft size={20} />
            </button>

            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white hover:text-[#c9a84c] transition-colors"
              style={{ background: 'rgba(255,255,255,0.1)' }}
              onClick={(e) => { e.stopPropagation(); next() }}
            >
              <ChevronRight size={20} />
            </button>

            <motion.div
              key={lightboxIdx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl max-h-[80vh] rounded-2xl overflow-hidden"
              style={{
                boxShadow: '0 0 40px rgba(255,255,255,0.2), 0 0 80px rgba(201,168,76,0.2)',
                border: '1px solid rgba(201,168,76,0.3)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[lightboxIdx].src}
                alt={images[lightboxIdx].alt}
                className="max-w-full max-h-[80vh] object-contain"
              />
              <div
                className="absolute bottom-0 left-0 right-0 p-4"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}
              >
                <p className="text-white text-sm font-medium">{images[lightboxIdx].alt}</p>
                <p className="text-white/50 text-xs mt-1">{lightboxIdx + 1} / {images.length}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
