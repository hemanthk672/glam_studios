import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, User, Phone, Scissors, Calendar, Clock, MessageSquare, CircleCheck as CheckCircle, Loader as Loader2 } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { serviceCategories, timeSlots } from '../data/services'

type BookingModalProps = {
  isOpen: boolean
  onClose: () => void
}

type ToastType = 'success' | 'error'

type FormData = {
  name: string
  phone: string
  service: string
  date: string
  time_slot: string
  notes: string
}

const PHONE_NUMBER = '919849907675'

function sendWhatsApp(data: FormData) {
  const msg = encodeURIComponent(
    `Hello Glam Studios Madhurawada! 🌟\n\n` +
    `*New Appointment Request*\n\n` +
    `👤 *Name:* ${data.name}\n` +
    `📞 *Phone:* ${data.phone}\n` +
    `💇 *Service:* ${data.service}\n` +
    `📅 *Date:* ${data.date}\n` +
    `⏰ *Time:* ${data.time_slot}\n` +
    `${data.notes ? `📝 *Notes:* ${data.notes}\n` : ''}` +
    `\nPlease confirm my appointment. Thank you!`
  )
  const url = `https://api.whatsapp.com/send?phone=${PHONE_NUMBER}&text=${msg}`
  const win = window.open(url, '_blank', 'noopener,noreferrer')
  if (win) {
    win.blur()
    setTimeout(() => win.close(), 500)
  }
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [form, setForm] = useState<FormData>({
    name: '',
    phone: '',
    service: '',
    date: '',
    time_slot: '',
    notes: '',
  })
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null)
  const [step, setStep] = useState(1)

  useEffect(() => {
    if (!isOpen) {
      setForm({ name: '', phone: '', service: '', date: '', time_slot: '', notes: '' })
      setStep(1)
    }
  }, [isOpen])

  const today = new Date().toISOString().split('T')[0]

  const showToast = (message: string, type: ToastType) => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 5000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { error } = await supabase.from('appointments').insert([
        {
          name: form.name,
          phone: form.phone,
          service: form.service,
          date: form.date,
          time_slot: form.time_slot,
          notes: form.notes,
          status: 'pending',
        },
      ])

      if (error) throw error

      sendWhatsApp(form)

      showToast(
        `Thank you, ${form.name}! Our staff will call you shortly for confirmation. 📞`,
        'success'
      )
      onClose()
    } catch {
      showToast('Something went wrong. Please call us directly at 098499 07675.', 'error')
    } finally {
      setLoading(false)
    }
  }

  const canProceedStep1 = form.name.trim() && form.phone.trim() && form.service

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
            onClick={onClose}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative w-full max-w-lg rounded-3xl overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #0a1225, #0d1f4a)',
                border: '1px solid rgba(201,168,76,0.35)',
                boxShadow: '0 0 40px rgba(201,168,76,0.2), 0 20px 60px rgba(0,0,0,0.5)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100'%3E%3Cpath d='M28 66L0 50V16L28 0L56 16V50L28 66z' fill='none' stroke='%23c9a84c' stroke-width='0.8'/%3E%3Cpath d='M28 166L0 150V116L28 100L56 116V150L28 166z' fill='none' stroke='%23c9a84c' stroke-width='0.8'/%3E%3C/svg%3E")`,
                }}
              />

              <div className="relative z-10 p-6 sm:p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2
                      className="text-2xl font-bold text-white"
                      style={{ fontFamily: 'Georgia, serif' }}
                    >
                      Book an{' '}
                      <span
                        style={{
                          fontStyle: 'italic',
                          background: 'linear-gradient(135deg, #c9a84c, #e8c97a)',
                          WebkitBackgroundClip: 'text',
                          backgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                        }}
                      >
                        Appointment
                      </span>
                    </h2>
                    <p className="text-white/40 text-sm mt-1">
                      Step {step} of 2 — {step === 1 ? 'Your Details' : 'Date & Time'}
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="flex gap-2 mb-6">
                  {[1, 2].map((s) => (
                    <div
                      key={s}
                      className="h-1 flex-1 rounded-full transition-all duration-300"
                      style={{
                        background: step >= s
                          ? 'linear-gradient(to right, #c9a84c, #e8c97a)'
                          : 'rgba(255,255,255,0.1)',
                      }}
                    />
                  ))}
                </div>

                <form onSubmit={handleSubmit}>
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4"
                      >
                        <div>
                          <label className="flex items-center gap-2 text-white/60 text-xs font-medium mb-1.5 uppercase tracking-wider">
                            <User size={12} /> Full Name
                          </label>
                          <input
                            type="text"
                            placeholder="Your name"
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl text-white placeholder-white/30 text-sm outline-none transition-all"
                            style={{
                              background: 'rgba(255,255,255,0.07)',
                              border: '1px solid rgba(201,168,76,0.25)',
                            }}
                          />
                        </div>

                        <div>
                          <label className="flex items-center gap-2 text-white/60 text-xs font-medium mb-1.5 uppercase tracking-wider">
                            <Phone size={12} /> Phone Number
                          </label>
                          <input
                            type="tel"
                            placeholder="10-digit mobile number"
                            required
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl text-white placeholder-white/30 text-sm outline-none transition-all"
                            style={{
                              background: 'rgba(255,255,255,0.07)',
                              border: '1px solid rgba(201,168,76,0.25)',
                            }}
                          />
                        </div>

                        <div>
                          <label className="flex items-center gap-2 text-white/60 text-xs font-medium mb-1.5 uppercase tracking-wider">
                            <Scissors size={12} /> Select Service
                          </label>
                          <select
                            required
                            value={form.service}
                            onChange={(e) => setForm({ ...form, service: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                            style={{
                              background: 'rgba(255,255,255,0.07)',
                              border: '1px solid rgba(201,168,76,0.25)',
                              color: form.service ? 'white' : 'rgba(255,255,255,0.3)',
                            }}
                          >
                            <option value="" style={{ background: '#0d1f4a' }}>Choose a service...</option>
                            {serviceCategories.map((cat) => (
                              <optgroup key={cat.id} label={cat.label} style={{ background: '#0d1f4a', color: '#c9a84c' }}>
                                {cat.services.map((s) => (
                                  <option key={s.name} value={s.name} style={{ background: '#0d1f4a', color: 'white' }}>
                                    {s.name} — {s.price}
                                  </option>
                                ))}
                              </optgroup>
                            ))}
                          </select>
                        </div>

                        <button
                          type="button"
                          disabled={!canProceedStep1}
                          onClick={() => setStep(2)}
                          className="w-full py-3.5 rounded-xl font-bold text-[#0d1f4a] text-sm transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105"
                          style={{
                            background: 'linear-gradient(135deg, #c9a84c, #e8c97a)',
                            boxShadow: '0 0 20px rgba(201,168,76,0.35)',
                          }}
                        >
                          Next: Choose Date & Time
                        </button>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4"
                      >
                        <div>
                          <label className="flex items-center gap-2 text-white/60 text-xs font-medium mb-1.5 uppercase tracking-wider">
                            <Calendar size={12} /> Preferred Date
                          </label>
                          <input
                            type="date"
                            required
                            min={today}
                            value={form.date}
                            onChange={(e) => setForm({ ...form, date: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none transition-all"
                            style={{
                              background: 'rgba(255,255,255,0.07)',
                              border: '1px solid rgba(201,168,76,0.25)',
                              colorScheme: 'dark',
                            }}
                          />
                        </div>

                        <div>
                          <label className="flex items-center gap-2 text-white/60 text-xs font-medium mb-1.5 uppercase tracking-wider">
                            <Clock size={12} /> Preferred Time
                          </label>
                          <div className="grid grid-cols-4 gap-2 max-h-40 overflow-y-auto pr-1">
                            {timeSlots.map((slot) => (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setForm({ ...form, time_slot: slot })}
                                className="py-2 rounded-lg text-xs font-medium transition-all duration-200"
                                style={
                                  form.time_slot === slot
                                    ? {
                                        background: 'linear-gradient(135deg, #c9a84c, #e8c97a)',
                                        color: '#0d1f4a',
                                        boxShadow: '0 0 10px rgba(201,168,76,0.4)',
                                      }
                                    : {
                                        background: 'rgba(255,255,255,0.07)',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        color: 'rgba(255,255,255,0.6)',
                                      }
                                }
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="flex items-center gap-2 text-white/60 text-xs font-medium mb-1.5 uppercase tracking-wider">
                            <MessageSquare size={12} /> Special Requests (Optional)
                          </label>
                          <textarea
                            placeholder="Any preferences or notes for our team..."
                            rows={2}
                            value={form.notes}
                            onChange={(e) => setForm({ ...form, notes: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl text-white placeholder-white/30 text-sm outline-none transition-all resize-none"
                            style={{
                              background: 'rgba(255,255,255,0.07)',
                              border: '1px solid rgba(201,168,76,0.25)',
                            }}
                          />
                        </div>

                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="flex-1 py-3.5 rounded-xl font-semibold text-white/70 text-sm transition-all hover:text-white"
                            style={{
                              background: 'rgba(255,255,255,0.07)',
                              border: '1px solid rgba(255,255,255,0.15)',
                            }}
                          >
                            Back
                          </button>
                          <button
                            type="submit"
                            disabled={loading || !form.date || !form.time_slot}
                            className="flex-[2] py-3.5 rounded-xl font-bold text-[#0d1f4a] text-sm flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105"
                            style={{
                              background: 'linear-gradient(135deg, #c9a84c, #e8c97a)',
                              boxShadow: '0 0 20px rgba(201,168,76,0.35)',
                            }}
                          >
                            {loading ? (
                              <>
                                <Loader2 size={16} className="animate-spin" />
                                Booking...
                              </>
                            ) : (
                              <>
                                <CheckCircle size={16} />
                                Confirm Appointment
                              </>
                            )}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>

                <p className="text-white/30 text-xs text-center mt-4">
                  Our team will confirm via WhatsApp & phone call within 30 minutes.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 80, scale: 0.9 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] w-full max-w-sm px-4"
          >
            <div
              className="rounded-2xl px-5 py-4 flex items-start gap-3 shadow-2xl"
              style={
                toast.type === 'success'
                  ? {
                      background: 'linear-gradient(135deg, #0d1f4a, #1a3a6b)',
                      border: '1px solid rgba(201,168,76,0.5)',
                      boxShadow: '0 0 30px rgba(201,168,76,0.2)',
                    }
                  : {
                      background: 'linear-gradient(135deg, #3d0f0f, #5c1a1a)',
                      border: '1px solid rgba(255,100,100,0.4)',
                    }
              }
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{
                  background: toast.type === 'success' ? 'rgba(201,168,76,0.2)' : 'rgba(255,100,100,0.2)',
                }}
              >
                <CheckCircle
                  size={16}
                  style={{ color: toast.type === 'success' ? '#c9a84c' : '#ff6464' }}
                />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">
                  {toast.type === 'success' ? 'Booking Confirmed!' : 'Error'}
                </p>
                <p className="text-white/70 text-xs mt-0.5 leading-relaxed">{toast.message}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
