import { motion } from 'framer-motion'
import { scaleIn, staggerContainer } from '../../utils/animations'
import { SectionHeader } from '../UI'
import { SKILLS } from '../../data'

function SkillCard({ category, color, items, index }) {
  return (
    <motion.div
      variants={scaleIn}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="relative p-6 rounded-2xl border border-[#1E293B] bg-[#0D1627] overflow-hidden"
    >
      {/* Corner glow */}
      <div
        className="absolute top-0 right-0 w-28 h-28 rounded-full opacity-[0.08] -translate-y-1/2 translate-x-1/2"
        style={{ background: color, filter: 'blur(30px)' }}
      />

      <h3
        className="text-xs font-bold tracking-[0.2em] uppercase mb-5"
        style={{ color }}
      >
        {category}
      </h3>

      <div className="flex flex-wrap gap-2">
        {items.map((skill, si) => (
          <motion.span
            key={skill}
            initial={{ opacity: 0, scale: 0.75 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: si * 0.05 }}
            whileHover={{ scale: 1.08, y: -2 }}
            className="px-3 py-1.5 rounded-lg text-sm font-semibold border cursor-default"
            style={{ color, borderColor: `${color}33`, background: `${color}10` }}
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-32" style={{ background: '#111827' }}>
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader label="Technical Expertise" title="Skills & Technologies" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {SKILLS.map((skill, i) => (
            <SkillCard key={skill.category} {...skill} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
