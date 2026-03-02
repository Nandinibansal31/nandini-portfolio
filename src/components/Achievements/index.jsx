import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeUp, scaleIn } from '../../utils/animations'
import { SectionHeader } from '../UI'
import { ACHIEVEMENTS } from '../../data'
import AchievementStat from './AchievementStat'

export default function Achievements() {
  const ref     = useRef(null)
  const inView  = useInView(ref, { once: true, amount: 0.4 })

  return (
    <section id="achievements" className="py-32" style={{ background: '#050A14' }}>
      <div className="max-w-5xl mx-auto px-6" ref={ref}>
        <SectionHeader label="Recognition" title="Achievements" />

        {ACHIEVEMENTS.map((ach, i) => (
          <motion.div
            key={i}
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative p-12 md:p-16 rounded-3xl border text-center overflow-hidden"
            style={{ background: '#0D1627', borderColor: 'rgba(0,245,212,0.2)' }}
          >
            {/* Top glow */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse, rgba(0,245,212,0.1), transparent 70%)' }}
            />
            {/* Top border accent */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, #00F5D4, transparent)' }}
            />

            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-6"
              style={{ background: 'linear-gradient(135deg, rgba(0,245,212,0.2), rgba(123,97,255,0.2))' }}
            >
              {ach.icon}
            </motion.div>

            <motion.h3
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-2xl md:text-3xl font-black text-white mb-3"
            >
              {ach.title}
            </motion.h3>
            <motion.p
              variants={fadeUp}
              custom={0.05}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-[#64748B] mb-12"
            >
              {ach.subtitle}
            </motion.p>

            {/* Stats with animated counters */}
            <div className="grid grid-cols-3 gap-8">
              {ach.stats.map((stat, si) => (
                <AchievementStat key={si} {...stat} inView={inView} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
