import { motion } from 'framer-motion'
import { Star, ArrowDown, MapPin } from 'lucide-react'

type HeroProps = {
  onBookClick: () => void
}

export default function Hero({ onBookClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0a1225 0%, #0d1f4a 40%, #1a3a6b 70%, #0a1225 100%)',
      }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100'%3E%3Cpath d='M28 66L0 50V16L28 0L56 16V50L28 66z' fill='none' stroke='%23c9a84c' stroke-width='0.8' stroke-opacity='1'/%3E%3Cpath d='M28 166L0 150V116L28 100L56 116V150L28 166z' fill='none' stroke='%23c9a84c' stroke-width='0.8' stroke-opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      <div
        className="absolute top-20 right-0 w-1/2 h-full opacity-20 hidden lg:block"
        style={{
          background: 'radial-gradient(ellipse at 80% 50%, rgba(201,168,76,0.3) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center gap-2 mb-6"
            >
              <div
                className="h-px flex-1 max-w-12"
                style={{ background: 'linear-gradient(to right, transparent, #c9a84c)' }}
              />
              <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium">
                Premier Unisex Salon
              </span>
              <div
                className="h-px flex-1 max-w-12"
                style={{ background: 'linear-gradient(to left, transparent, #c9a84c)' }}
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-4"
            >
              Get{' '}
              <span
                className="block"
                style={{
                  fontFamily: 'Georgia, "Palatino Linotype", serif',
                  fontStyle: 'italic',
                  background: 'linear-gradient(135deg, #c9a84c 0%, #e8c97a 50%, #c9a84c 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Pampered
              </span>
              <span className="block text-white">at Glam</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-white/70 text-lg mb-8 leading-relaxed max-w-lg"
            >
              Experience luxury hair, skin, and nail services in the heart of Madhurawada.
              Where beauty meets artistry — award-winning salon with 539+ glowing reviews.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center gap-2 mb-8"
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill={i < 4 ? '#c9a84c' : 'none'}
                    stroke="#c9a84c"
                    className={i === 4 ? 'opacity-60' : ''}
                  />
                ))}
              </div>
              <span className="text-[#c9a84c] font-bold text-lg">4.8</span>
              <span className="text-white/50 text-sm">· 539+ Reviews on Google</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={onBookClick}
                className="group relative px-8 py-4 rounded-full font-bold text-[#0d1f4a] text-base transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                style={{
                  background: 'linear-gradient(135deg, #c9a84c 0%, #e8c97a 50%, #c9a84c 100%)',
                  boxShadow: '0 0 25px rgba(201,168,76,0.5), 0 4px 20px rgba(0,0,0,0.3)',
                }}
              >
                Book Appointment
              </button>
              <a
                href="#services"
                className="px-8 py-4 rounded-full font-semibold text-[#c9a84c] text-base border transition-all duration-300 hover:bg-[#c9a84c]/10 text-center"
                style={{ borderColor: 'rgba(201,168,76,0.5)', boxShadow: '0 0 10px rgba(201,168,76,0.15)' }}
              >
                Explore Services
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="flex items-center gap-2 mt-8 text-white/50 text-sm"
            >
              <MapPin size={14} className="text-[#c9a84c]" />
              <span>Plot No 719 A, above Apollo Pharmacy, Madhurawada, Visakhapatnam</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="hidden lg:flex flex-col items-center gap-6"
          >
            <div
              className="relative w-full max-w-md rounded-2xl overflow-hidden"
              style={{
                boxShadow: '0 0 40px rgba(255,255,255,0.15), 0 0 80px rgba(201,168,76,0.2)',
                border: '1px solid rgba(201,168,76,0.3)',
              }}
            >
              <img
                src="https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Glam Studios interior"
                className="w-full h-80 object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(13,31,74,0.8) 0%, transparent 60%)',
                }}
              />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-[#c9a84c] font-semibold text-sm tracking-wider">GLAM STUDIOS</p>
                <p className="text-white/80 text-xs">Hair · Makeup · Skin · Nails</p>
              </div>
            </div>

            <div className="flex gap-4 w-full max-w-md">
              {[
                { label: '539+', sub: 'Happy Clients' },
                { label: '4.8★', sub: 'Google Rating' },
                { label: '10+', sub: 'Awards Won' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex-1 rounded-xl p-4 text-center"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(201,168,76,0.25)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <p
                    className="text-xl font-bold"
                    style={{
                      background: 'linear-gradient(135deg, #c9a84c, #e8c97a)',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {stat.label}
                  </p>
                  <p className="text-white/50 text-xs mt-1">{stat.sub}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <a href="#about" className="text-[#c9a84c]/60 hover:text-[#c9a84c] transition-colors">
          <ArrowDown size={24} />
        </a>
      </motion.div>
    </section>
  )
}
