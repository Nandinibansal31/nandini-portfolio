import { motion } from 'framer-motion'
import { scaleIn } from '../../utils/animations'
import { Badge } from '../UI'

export default function ProjectCard({ project, index, onOpenModal }) {
  return (
    <motion.div
      variants={scaleIn}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileHover={{ y: -8, scale: 1.01 }}
      onClick={() => onOpenModal(project)}
      className="group relative p-7 rounded-3xl border border-[#1E293B] bg-[#0D1627] cursor-pointer overflow-hidden"
    >
      {/* Hover glow bg */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
        style={{ background: `radial-gradient(circle at 30% 30%, ${project.color}18, transparent 60%)` }}
      />
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <span className="text-3xl">{project.emoji}</span>
          <div className="flex gap-2">
            {/* GitHub link */}
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-sm border border-[#1E293B] bg-[#111827] text-[#E2E8F0] no-underline"
              title="View on GitHub"
            >
              ⬡
            </motion.a>
            {/* Details button */}
            <motion.button
              whileHover={{ scale: 1.2 }}
              onClick={(e) => { e.stopPropagation(); onOpenModal(project) }}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-sm border cursor-pointer"
              style={{ background: `${project.color}20`, borderColor: `${project.color}40`, color: project.color }}
            >
              ↗
            </motion.button>
          </div>
        </div>

        <h3 className="text-xl font-black text-white mb-2">{project.title}</h3>
        <p className="text-sm leading-relaxed text-[#64748B] mb-4">{project.shortDesc}</p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1 mb-4">
          {project.tech.map((t) => <Badge key={t} label={t} color={project.color} />)}
        </div>

        {/* Read more hint */}
        <div
          className="flex items-center gap-2 text-xs font-bold"
          style={{ color: project.color }}
        >
          <span>Click for details</span>
          <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
        </div>
      </div>
    </motion.div>
  )
}
