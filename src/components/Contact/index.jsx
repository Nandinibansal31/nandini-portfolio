import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { fadeLeft, fadeUp } from '../../utils/animations'
import { SectionHeader } from '../UI'
import { PERSONAL } from '../../data'

const SOCIALS = [
  { label: 'GitHub',   href: 'https://github.com/Nandinibansal31',                       color: '#E2E8F0', icon: '⬡' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nandini-bansal-61ba67273/', color: '#0A66C2', icon: 'in' },
  { label: 'Email',    href: `mailto:${PERSONAL.email}`,                                  color: '#00F5D4', icon: '@' },
]

const inputClass = 'w-full px-4 py-3.5 rounded-xl border border-[#1E293B] bg-[#111827] text-[#E2E8F0] text-sm outline-none focus:border-accent transition-colors font-syne placeholder:text-[#64748B]'

export default function Contact() {
  const [form,    setForm]    = useState({ name: '', email: '', message: '' })
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSuccess(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSuccess(false), 3500)
  }

  return (
    <section id="contact" className="py-32" style={{ background: '#050A14' }}>
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader label="Let's Talk" title="Get In Touch" />

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left info */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-black text-white mb-3">
                Let's build something amazing together
              </h3>
              <p className="text-[#64748B] leading-relaxed">
                Whether it's a new opportunity, collaboration, or just a conversation
                about tech — my inbox is always open!
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-3">
              {[
                { icon: '✉️', label: 'Email',    value: PERSONAL.email,    href: `mailto:${PERSONAL.email}` },
                { icon: '📍', label: 'Location', value: PERSONAL.location, href: null },
              ].map((detail) => (
                <div
                  key={detail.label}
                  className="flex items-center gap-4 p-4 rounded-xl border border-[#1E293B] bg-[#0D1627]"
                >
                  <span className="text-xl">{detail.icon}</span>
                  <div>
                    <p className="text-xs text-[#64748B] mb-0.5">{detail.label}</p>
                    {detail.href ? (
                      <a href={detail.href} className="text-sm font-semibold text-white hover:text-accent transition-colors no-underline">
                        {detail.value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-white">{detail.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              {SOCIALS.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 py-3 rounded-xl border border-[#1E293B] bg-[#0D1627] flex items-center justify-center gap-2 text-sm font-semibold no-underline transition-colors"
                  style={{ color: s.color }}
                >
                  {s.icon} {s.label}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full min-h-[380px] flex flex-col items-center justify-center rounded-3xl border border-[#1E293B]"
                  style={{ background: '#0D1627', borderColor: 'rgba(0,245,212,0.3)' }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.1 }}
                    className="text-6xl mb-4"
                  >
                    🎉
                  </motion.div>
                  <h3 className="text-xl font-black text-white mb-2">Message Sent!</h3>
                  <p className="text-[#64748B]">I'll get back to you soon.</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="p-8 rounded-3xl border border-[#1E293B] space-y-5"
                  style={{ background: '#0D1627' }}
                >
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#64748B] mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                      className={inputClass}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#64748B] mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                      className={inputClass}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#64748B] mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project or opportunity..."
                      rows={5}
                      required
                      className={inputClass}
                      style={{ resize: 'vertical' }}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-4 rounded-xl font-black text-sm text-black cursor-pointer border-none font-syne"
                    style={{
                      background: 'linear-gradient(135deg, #00F5D4, #7B61FF)',
                      boxShadow: '0 0 30px rgba(0,245,212,0.25)',
                    }}
                  >
                    Send Message →
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
