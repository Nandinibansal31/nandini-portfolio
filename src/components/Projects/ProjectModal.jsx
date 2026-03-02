import { motion, AnimatePresence } from 'framer-motion'
import { modalVariants } from '../../utils/animations'
import { Badge } from '../UI'

export default function ProjectModal({ project, onClose }) {
  if (!project) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-6"
        style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(14px)' }}
        onClick={onClose}
      >
        <motion.div
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="max-w-lg w-full rounded-3xl p-8 relative"
          style={{ background: '#0D1627', border: `1px solid ${project.color}33` }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 rounded-lg flex items-center justify-center text-base cursor-pointer border-none"
            style={{ background: '#1E293B', color: '#64748B' }}
          >
            ✕
          </button>

          {/* Accent top line */}
          <div
            className="absolute top-0 left-0 right-0 h-px rounded-t-3xl"
            style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
          />

          <div className="text-4xl mb-4">{project.emoji}</div>
          <h3 className="text-2xl font-black text-white mb-3">{project.title}</h3>
          <p className="text-sm leading-relaxed text-[#64748B] mb-5">{project.longDesc}</p>

          <div className="flex flex-wrap gap-1 mb-6">
            {project.tech.map((t) => <Badge key={t} label={t} color={project.color} />)}
          </div>

          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="block w-full py-3.5 rounded-xl font-bold text-sm text-center text-black no-underline"
            style={{ background: `linear-gradient(135deg, ${project.color}, #7B61FF)` }}
          >
            View on GitHub →
          </motion.a>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
