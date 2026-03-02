import { motion } from 'framer-motion'
import { scaleIn, staggerContainer } from '../../utils/animations'
import { SectionHeader } from '../UI'
import { CERTIFICATIONS } from '../../data'

function CertCard({ icon, name, issuer, color, index }) {
  return (
    <motion.div
      variants={scaleIn}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileHover={{ y: -10, rotate: 0.5 }}
      className="group relative p-7 rounded-2xl border border-[#1E293B] bg-[#0D1627] text-center overflow-hidden cursor-default"
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 50% 50%, ${color}18, transparent 70%)` }}
      />

      <motion.span
        whileHover={{ scale: 1.2, rotate: 10 }}
        className="text-4xl mb-4 block"
      >
        {icon}
      </motion.span>

     <h4 className="font-black text-white text-sm mb-2 leading-snug min-h-[48px] flex items-center justify-center">
  {name}
</h4>
      <p className="text-xs mb-4 font-semibold" style={{ color }}>{issuer}</p>

      <div className="h-px w-full rounded-full mb-4" style={{ background: `${color}40` }} />

      <div
        className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-bold"
        style={{ background: `${color}20`, color }}
      >
        ✓ Certified
      </div>
    </motion.div>
  )
}

export default function Certifications() {
  return (
    <section id="certifications" className="py-32" style={{ background: '#111827' }}>
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader label="Credentials" title="Certifications" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {CERTIFICATIONS.map((cert, i) => (
            <CertCard key={cert.name} {...cert} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
