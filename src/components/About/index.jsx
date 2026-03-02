import { motion } from 'framer-motion'
import { fadeUp, fadeLeft, scaleIn, staggerContainer } from '../../utils/animations'
import { SectionHeader } from '../UI'
import { PERSONAL, STATS } from '../../data'
import profilePhoto from '../../assets/images/nandini.jpeg'

const TAGS = ['📍 Meerut, India', '🎓 B.Tech CSE (AI)', '💼 SDE @ Rapipay', '🤖 AI Enthusiast']

export default function About() {
  return (
    <section id="about" className="pt-16 pb-32" style={{ background: '#050A14' }}>
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader label="Who I Am" title="About Me" />

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left — photo + tags */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col items-center md:items-start"
          >
            {/* Photo card */}
            <div className="relative w-64 h-72 mb-8">
              <div
                className="absolute inset-0 rounded-3xl p-[3px]"
                style={{ background: 'linear-gradient(135deg, #00F5D4, #7B61FF, #FF6B6B)' }}
              >
                <div className="w-full h-full rounded-[22px] overflow-hidden bg-[#0D1627]">
                  <motion.img
                    src={profilePhoto}
                    alt="Nandini Bansal"
                    className="w-full h-full object-cover object-top"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </div>
              {/* Status dot */}
              <motion.div
                animate={{ opacity: [1, 0.4, 1], scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-4 right-4 w-3 h-3 rounded-full bg-accent shadow-lg z-10"
                style={{ boxShadow: '0 0 10px #00F5D4' }}
              />
              {/* Badge */}
              <div
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap px-5 py-2 rounded-full text-xs font-bold text-black shadow-lg"
                style={{ background: 'linear-gradient(135deg, #00F5D4, #7B61FF)' }}
              >
                🚀 Software Engineer
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-3 mt-6 justify-center md:justify-start">
              {TAGS.map((tag) => (
                <motion.span
                  key={tag}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="text-sm px-3 py-1.5 rounded-xl border border-[#1E293B] bg-[#0D1627] text-[#E2E8F0] cursor-default"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Right — text + stats */}
          <div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4 mb-10"
            >
              <p className="text-lg leading-relaxed text-[#E2E8F0]">
                I'm a passionate{' '}
                <strong className="text-accent font-bold">Software Engineer</strong> specializing
                in frontend development and AI-driven solutions. Currently working as an{' '}
                <strong className="text-accent2 font-bold">SDE Trainee at Rapipay</strong>,
                building production-grade React applications.
              </p>
              <p className="leading-relaxed text-[#64748B]">{PERSONAL.bio2}</p>
              <p className="leading-relaxed text-[#64748B]">{PERSONAL.bio3}</p>
            </motion.div>

            {/* Stats grid */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  variants={scaleIn}
                  custom={i}
                  whileHover={{ scale: 1.05, y: -4 }}
                  className="p-5 rounded-2xl border border-[#1E293B] bg-[#0D1627] text-center transition-all"
                >
                  <div className="text-3xl font-black mb-1 text-gradient">{stat.value}</div>
                  <div className="text-sm text-[#64748B]">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
