import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star, Award, Users, Sparkles, Heart } from 'lucide-react'

const highlights = [
  { icon: Star, label: '4.8 Stars', sub: '539+ Google Reviews', color: '#c9a84c' },
  { icon: Award, label: '10+ Awards', sub: 'National & Regional', color: '#c9a84c' },
  { icon: Users, label: 'Expert Team', sub: 'Mr. Dhanush & Staff', color: '#c9a84c' },
  { icon: Heart, label: 'Peaceful Ambience', sub: 'Luxury Experience', color: '#c9a84c' },
]

const interiorImages = [
  {
    src: 'https://images.pexels.com/photos/3992874/pexels-photo-3992874.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Main styling floor',
    size: 'tall',
  },
  {
    src: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Reception area',
    size: 'normal',
  },
  {
    src: 'https://images.pexels.com/photos/3997391/pexels-photo-3997391.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'LED backlit mirrors',
    size: 'normal',
  },
  {
    src: 'https://images.pexels.com/photos/3738348/pexels-photo-3738348.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Hair color station',
    size: 'wide',
  },
]

function FadeInWhenVisible({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay }}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  return (
    <section id="about" className="py-24 hex-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible>
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-12" style={{ background: 'linear-gradient(to right, transparent, #c9a84c)' }} />
              <Sparkles size={16} style={{ color: '#c9a84c' }} />
              <span className="text-xs tracking-[0.3em] uppercase font-medium" style={{ color: '#c9a84c' }}>
                Our Story
              </span>
              <Sparkles size={16} style={{ color: '#c9a84c' }} />
              <div className="h-px w-12" style={{ background: 'linear-gradient(to left, transparent, #c9a84c)' }} />
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-[#0d1f4a] leading-tight"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              About{' '}
              <span
                style={{
                  fontStyle: 'italic',
                  background: 'linear-gradient(135deg, #c9a84c 0%, #e8c97a 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Glam Studios
              </span>
            </h2>
            <p className="text-[#1a1a2e]/60 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
              Nestled above Apollo Pharmacy in Madhurawada, Glam Studios is Visakhapatnam's most
              celebrated unisex salon — a sanctuary where every visit transforms into a luxurious
              personal experience.
            </p>
          </div>
        </FadeInWhenVisible>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {highlights.map((h, i) => (
                <FadeInWhenVisible key={h.label} delay={i * 0.1}>
                  <div
                    className="rounded-2xl p-5 flex items-start gap-4 transition-all duration-300 hover:scale-105"
                    style={{
                      background: 'white',
                      border: '1px solid rgba(201,168,76,0.25)',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg, #c9a84c20, #c9a84c30)' }}
                    >
                      <h.icon size={18} style={{ color: '#c9a84c' }} />
                    </div>
                    <div>
                      <p className="font-bold text-[#0d1f4a] text-sm">{h.label}</p>
                      <p className="text-[#1a1a2e]/50 text-xs mt-0.5">{h.sub}</p>
                    </div>
                  </div>
                </FadeInWhenVisible>
              ))}
            </div>

            <FadeInWhenVisible delay={0.4}>
              <div
                className="rounded-2xl p-6"
                style={{
                  background: 'linear-gradient(135deg, #0d1f4a, #1a3a6b)',
                  boxShadow: '0 0 30px rgba(13,31,74,0.2)',
                }}
              >
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#c9a84c" color="#c9a84c" />
                  ))}
                  <span className="text-white/60 text-sm ml-2">— Priya K., Google Review</span>
                </div>
                <p className="text-white/80 text-sm leading-relaxed italic">
                  "Absolutely love Glam Studios! Mr. Dhanush and the team are incredibly talented.
                  The ambience is so peaceful and luxurious — it feels like a five-star experience.
                  Best salon in Madhurawada, hands down!"
                </p>
              </div>
            </FadeInWhenVisible>
          </div>

          <FadeInWhenVisible delay={0.2}>
            <div className="grid grid-cols-2 gap-3">
              {interiorImages.map((img, i) => (
                <div
                  key={i}
                  className={`rounded-2xl overflow-hidden relative group cursor-pointer ${
                    img.size === 'tall' ? 'row-span-2' : ''
                  } ${img.size === 'wide' ? 'col-span-2' : ''}`}
                  style={{
                    boxShadow: '0 0 20px rgba(255,255,255,0.3), 0 0 40px rgba(201,168,76,0.15)',
                    border: '1px solid rgba(201,168,76,0.2)',
                  }}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className={`w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                      img.size === 'tall' ? 'h-full min-h-64' : 'h-36'
                    } ${img.size === 'wide' ? 'h-44' : ''}`}
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3"
                    style={{
                      background: 'linear-gradient(to top, rgba(13,31,74,0.7) 0%, transparent 60%)',
                    }}
                  >
                    <p className="text-white text-xs font-medium">{img.alt}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeInWhenVisible>
        </div>
      </div>
    </section>
  )
}
