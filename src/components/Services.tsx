import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Sparkles, Clock, Flame } from 'lucide-react'
import { serviceCategories } from '../data/services'

type ServicesProps = {
  onBookClick: () => void
}

export default function Services({ onBookClick }: ServicesProps) {
  const [activeTab, setActiveTab] = useState('women')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const activeCategory = serviceCategories.find((c) => c.id === activeTab)!

  return (
    <section id="services" className="py-24 navy-hex-pattern">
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
              Our Services
            </span>
            <Sparkles size={16} style={{ color: '#c9a84c' }} />
            <div className="h-px w-12" style={{ background: 'linear-gradient(to left, transparent, #c9a84c)' }} />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-white leading-tight"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Service{' '}
            <span
              style={{
                fontStyle: 'italic',
                background: 'linear-gradient(135deg, #c9a84c 0%, #e8c97a 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Menu
            </span>
          </h2>
          <p className="text-white/50 mt-4 max-w-xl mx-auto">
            Premium treatments curated by our award-winning stylists. Quality guaranteed.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center mb-10"
        >
          <div
            className="flex rounded-full p-1.5"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(201,168,76,0.25)',
            }}
          >
            {serviceCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeTab === cat.id ? 'text-[#0d1f4a]' : 'text-white/60 hover:text-white'
                }`}
                style={
                  activeTab === cat.id
                    ? {
                        background: 'linear-gradient(135deg, #c9a84c, #e8c97a)',
                        boxShadow: '0 0 15px rgba(201,168,76,0.4)',
                      }
                    : {}
                }
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {activeCategory.services.map((service) => (
            <div
              key={service.name}
              className="group rounded-2xl p-5 relative transition-all duration-300 hover:scale-105 cursor-pointer"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(201,168,76,0.2)',
                boxShadow: service.popular ? '0 0 15px rgba(201,168,76,0.15)' : 'none',
              }}
              onClick={onBookClick}
            >
              {service.popular && (
                <div className="absolute -top-2 -right-2">
                  <div
                    className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold text-[#0d1f4a]"
                    style={{ background: 'linear-gradient(135deg, #c9a84c, #e8c97a)' }}
                  >
                    <Flame size={10} />
                    Popular
                  </div>
                </div>
              )}
              <p className="text-white font-semibold text-sm mb-1 group-hover:text-[#c9a84c] transition-colors">
                {service.name}
              </p>
              <div className="flex items-center gap-1 text-white/40 text-xs mb-3">
                <Clock size={11} />
                <span>{service.duration}</span>
              </div>
              <div className="flex items-center justify-between">
                <span
                  className="text-xl font-bold"
                  style={{
                    background: 'linear-gradient(135deg, #c9a84c, #e8c97a)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {service.price}
                </span>
                <span className="text-white/30 text-xs group-hover:text-[#c9a84c]/60 transition-colors">
                  Book →
                </span>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-center mt-12"
        >
          <button
            onClick={onBookClick}
            className="px-10 py-4 rounded-full font-bold text-[#0d1f4a] text-base transition-all duration-300 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #c9a84c, #e8c97a)',
              boxShadow: '0 0 30px rgba(201,168,76,0.4)',
            }}
          >
            Book Your Appointment
          </button>
        </motion.div>
      </div>
    </section>
  )
}
