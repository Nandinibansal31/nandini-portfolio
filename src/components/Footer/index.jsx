import { motion } from 'framer-motion'
import { PERSONAL } from '../../data'

export default function Footer() {
  return (
    <footer
      className="py-10 border-t border-[#1E293B] text-center"
      style={{ background: '#111827' }}
    >
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-sm text-[#64748B]"
      >
        Designed &amp; Built with{' '}
        <span className="text-[#FF6B6B]">♥</span> by{' '}
        <span className="text-accent font-bold">{PERSONAL.name}</span>
        {' '}· {new Date().getFullYear()}
      </motion.p>
      <p className="text-xs mt-1" style={{ color: '#1E293B' }}>
        React &middot; Tailwind CSS &middot; Framer Motion
      </p>
    </footer>
  )
}
