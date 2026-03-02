// ─── SHARED UI PRIMITIVES ─────────────────────────────────────────────────────
import { motion } from 'framer-motion'
import { fadeUp } from '../../utils/animations'

/** Section header with label, title and gradient underline */
export function SectionHeader({ label, title }) {
  return (
    <div className="text-center mb-16">
      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-xs tracking-[0.3em] uppercase text-accent mb-3"
      >
        {label}
      </motion.p>
      <motion.h2
        variants={fadeUp}
        custom={0.05}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-black text-white tracking-tight"
      >
        {title}
      </motion.h2>
      <motion.div
        variants={fadeUp}
        custom={0.1}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mt-4 mx-auto w-16 h-0.5 rounded-full"
        style={{ background: 'linear-gradient(90deg, #00F5D4, #7B61FF)' }}
      />
    </div>
  )
}

/** Tech / skill pill badge */
export function Badge({ label, color = '#00F5D4' }) {
  return (
    <span
      className="inline-block px-2.5 py-1 rounded-lg text-xs font-semibold mr-1 mb-1 border"
      style={{ color, borderColor: `${color}44`, background: `${color}11` }}
    >
      {label}
    </span>
  )
}

/** Animated CTA button — primary gradient style */
export function PrimaryButton({ children, onClick, className = '' }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`px-7 py-3.5 rounded-xl font-bold text-sm text-black cursor-pointer ${className}`}
      style={{
        background: 'linear-gradient(135deg, #00F5D4, #7B61FF)',
        boxShadow: '0 0 30px rgba(0,245,212,0.35)',
      }}
    >
      {children}
    </motion.button>
  )
}

/** Outline button */
export function OutlineButton({ children, onClick, color = '#1E293B', className = '' }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`px-7 py-3.5 rounded-xl font-bold text-sm text-[#E2E8F0] cursor-pointer bg-transparent ${className}`}
      style={{ border: `1.5px solid ${color}` }}
    >
      {children}
    </motion.button>
  )
}
