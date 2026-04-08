import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Trophy, Award, Sparkles } from 'lucide-react'

const awards = [
  { title: 'Business World', sub: 'Young Entrepreneur Award', year: '2017', icon: '🏆' },
  { title: 'Indian Salon & Wellness Awards', sub: 'National Salon of the Year – Men', year: '2019', icon: '🌟' },
  { title: 'Franchise India', sub: 'Advance Salon of the Year – Metro', year: '2019', icon: '🥇' },
  { title: 'Indian Salon & Wellness Awards', sub: 'Rising Star of the Year', year: '2017', icon: '⭐' },
  { title: 'Times Business Awards', sub: 'Beautypreneur of the Year', year: '2019', icon: '🏅' },
  { title: 'Wella + Strands', sub: 'Excellence in Hair Services', year: '2019', icon: '✨' },
  { title: 'Yamaha Fascino Miss Diva', sub: 'Official Styling Partner', year: '2018', icon: '👑' },
  { title: 'Colors Femina Miss India', sub: 'Official Grooming Partner', year: '2019', icon: '💎' },
]

const marqueeItems = [...awards, ...awards]

export default function Awards() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="awards" className="py-24 hex-pattern">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12" style={{ background: 'linear-gradient(to right, transparent, #c9a84c)' }} />
            <Trophy size={16} style={{ color: '#c9a84c' }} />
            <span className="text-xs tracking-[0.3em] uppercase font-medium" style={{ color: '#c9a84c' }}>
              Recognition
            </span>
            <Trophy size={16} style={{ color: '#c9a84c' }} />
            <div className="h-px w-12" style={{ background: 'linear-gradient(to left, transparent, #c9a84c)' }} />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#0d1f4a] leading-tight"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Awards &{' '}
            <span
              style={{
                fontStyle: 'italic',
                background: 'linear-gradient(135deg, #c9a84c 0%, #e8c97a 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Achievements
            </span>
          </h2>
          <p className="text-[#1a1a2e]/60 mt-4 max-w-xl mx-auto">
            Nationally and regionally recognized for excellence in beauty and wellness services.
          </p>
        </motion.div>

        <div className="overflow-hidden mb-12">
          <div className="flex marquee-track gap-6" style={{ width: 'max-content' }}>
            {marqueeItems.map((award, i) => (
              <div
                key={`${award.title}-${i}`}
                className="flex items-center gap-4 px-6 py-4 rounded-2xl flex-shrink-0"
                style={{
                  background: 'white',
                  border: '1px solid rgba(201,168,76,0.3)',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.06), 0 0 10px rgba(201,168,76,0.1)',
                  minWidth: '260px',
                }}
              >
                <span className="text-3xl">{award.icon}</span>
                <div>
                  <p className="font-bold text-[#0d1f4a] text-sm leading-tight">{award.title}</p>
                  <p className="text-[#1a1a2e]/50 text-xs mt-0.5">{award.sub}</p>
                  <p className="text-[#c9a84c] text-xs font-semibold mt-1">{award.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {awards.slice(0, 4).map((award, i) => (
            <motion.div
              key={award.title + i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              className="rounded-2xl p-6 text-center relative overflow-hidden group transition-all duration-300 hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #0d1f4a, #1a3a6b)',
                border: '1px solid rgba(201,168,76,0.3)',
                boxShadow: '0 0 20px rgba(13,31,74,0.3)',
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.1), transparent)' }}
              />
              <div className="text-4xl mb-3">{award.icon}</div>
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-3"
                style={{ background: 'rgba(201,168,76,0.2)' }}
              >
                <Award size={14} style={{ color: '#c9a84c' }} />
              </div>
              <p
                className="text-xs font-bold tracking-wider uppercase mb-1"
                style={{ color: '#c9a84c' }}
              >
                {award.year}
              </p>
              <p className="text-white font-semibold text-sm mb-1">{award.title}</p>
              <p className="text-white/50 text-xs">{award.sub}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-12 rounded-2xl p-8 text-center relative overflow-hidden"
          style={{
            background: 'white',
            border: '1px solid rgba(201,168,76,0.25)',
            boxShadow: '0 4px 30px rgba(0,0,0,0.08)',
          }}
        >
          <Sparkles className="mx-auto mb-3" size={24} style={{ color: '#c9a84c' }} />
          <h3 className="text-xl font-bold text-[#0d1f4a] mb-2">
            Official Partner for National Beauty Pageants
          </h3>
          <p className="text-[#1a1a2e]/60 text-sm max-w-2xl mx-auto">
            Glam Studios has been the official grooming and styling partner for Yamaha Fascino Miss Diva –
            Miss Universe India 2018 and Colors Femina Miss India 2019, bringing pageant-level glamour
            to every client.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
