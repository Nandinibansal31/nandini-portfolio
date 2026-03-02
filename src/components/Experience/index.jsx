import { motion } from 'framer-motion'
import { fadeLeft, fadeUp, scaleIn } from '../../utils/animations'
import { SectionHeader, Badge } from '../UI'
import { EXPERIENCE, EDUCATION } from '../../data'

function TimelineDot({ color = '#00F5D4' }) {
  return (
    <div
      className="absolute -left-[2.15rem] top-3 w-4 h-4 rounded-full border-2 flex items-center justify-center"
      style={{ borderColor: color, background: '#050A14' }}
    >
      <div className="w-2 h-2 rounded-full" style={{ background: color }} />
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="py-32" style={{ background: '#111827' }}>
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader label="Career" title="Experience & Education" />

        <div className="grid md:grid-cols-2 gap-16">
          {/* Work Experience */}
          <div>
            <motion.h3
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-xl font-bold mb-8 flex items-center gap-3 text-[#E2E8F0]"
            >
              <span className="w-9 h-9 rounded-xl flex items-center justify-center text-sm"
                style={{ background: 'rgba(0,245,212,0.15)', color: '#00F5D4' }}>
                💼
              </span>
              Work Experience
            </motion.h3>

            <div className="relative pl-8">
              {/* Vertical line */}
              <div
                className="absolute left-0 top-0 bottom-0 w-px"
                style={{ background: 'linear-gradient(180deg, #00F5D4, #7B61FF, transparent)' }}
              />

              {EXPERIENCE.map((job, i) => (
                <motion.div
                  key={job.company}
                  variants={fadeLeft}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="relative mb-4"
                >
                  <TimelineDot color={job.color} />
                  <div className="p-6 rounded-2xl border border-[#1E293B] bg-[#0D1627]">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <h4 className="font-black text-lg text-white">{job.role}</h4>
                        <p className="font-semibold" style={{ color: job.color }}>{job.company}</p>
                      </div>
                      <span
                        className="text-xs px-3 py-1 rounded-full font-semibold"
                        style={{ background: `${job.color}20`, color: job.color }}
                      >
                        {job.period}
                      </span>
                    </div>

                    <ul className="space-y-2">
                      {job.duties.map((duty, di) => (
                        <motion.li
                          key={di}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: di * 0.07 }}
                          className="flex gap-3 text-sm leading-relaxed text-[#64748B]"
                        >
                          <span className="text-accent flex-shrink-0 mt-0.5">▹</span>
                          {duty}
                        </motion.li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1">
                      {job.tech.map((t) => <Badge key={t} label={t} color={job.color} />)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <motion.h3
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-xl font-bold mb-8 flex items-center gap-3 text-[#E2E8F0]"
            >
              <span className="w-9 h-9 rounded-xl flex items-center justify-center text-sm"
                style={{ background: 'rgba(123,97,255,0.15)', color: '#7B61FF' }}>
                🎓
              </span>
              Education
            </motion.h3>

            <div className="relative pl-8 space-y-5">
              <div
                className="absolute left-0 top-0 bottom-0 w-px"
                style={{ background: 'linear-gradient(180deg, #7B61FF, #FF6B6B, transparent)' }}
              />

              {EDUCATION.map((edu, i) => (
                <motion.div
                  key={edu.degree}
                  variants={fadeUp}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="relative"
                >
                  <TimelineDot color={edu.color} />
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-5 rounded-2xl border border-[#1E293B] bg-[#0D1627]"
                  >
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-1">
                      <h4 className="font-bold text-white text-sm leading-snug">{edu.degree}</h4>
                      <span
                        className="text-xs px-2 py-0.5 rounded-full font-semibold flex-shrink-0"
                        style={{ background: `${edu.color}20`, color: edu.color }}
                      >
                        {edu.metric}
                      </span>
                    </div>
                    <p className="text-sm text-[#64748B] mb-1">{edu.school}</p>
                    <p className="text-xs font-semibold" style={{ color: edu.color }}>{edu.period}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
