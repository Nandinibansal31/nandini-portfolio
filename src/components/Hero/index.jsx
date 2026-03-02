import { motion } from 'framer-motion'
import { fadeUp } from '../../utils/animations'
import { useTypingEffect } from '../../hooks/useTypingEffect'
import { PERSONAL } from '../../data'
import ParticleField from './ParticleField'
import profilePhoto from '../../assets/images/nandini.jpeg'

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

const SOCIALS = [
  { label: 'GitHub',   href: 'https://github.com/Nandinibansal31',                       icon: '⬡' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nandini-bansal-61ba67273/', icon: 'in' },
  { label: 'Email',    href: 'mailto:nandinibansal84@gmail.com',                       icon: '@' },
]

export default function Hero() {
  const typedText = useTypingEffect(PERSONAL.typingWords, 85, 1800)

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: '#050A14',paddingTop:'90px' }}
    >
      <ParticleField />

      {/* Gradient blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-[0.08]" style={{ background: '#00F5D4' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-[0.08]" style={{ background: '#7B61FF' }} />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full blur-3xl opacity-[0.05] -translate-x-1/2 -translate-y-1/2" style={{ background: '#FF6B6B' }} />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Status badge */}
        {/* <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-8 border"
          style={{ background: 'rgba(0,245,212,0.1)', borderColor: 'rgba(0,245,212,0.3)', color: '#00F5D4' }}
        >
          {/* <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          Open to new opportunities */}
        {/* </motion.div>  */}

        {/* Profile photo */}
        <motion.div
          variants={fadeUp}
          custom={0.1}
          initial="hidden"
          animate="visible"
          className="relative w-36 h-36 mb-8"
        >
          {/* Spinning gradient ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-[-5px] rounded-full"
            style={{ background: 'linear-gradient(135deg, #00F5D4, #7B61FF, #FF6B6B, #00F5D4)' }}
          />
          {/* Ring gap */}
          <div className="absolute inset-[-3px] rounded-full" style={{ background: '#050A14' }} />
          {/* Photo */}
        <img
  src={profilePhoto}
  alt="Nandini Bansal"
  className="relative z-10 w-36 h-36 rounded-full object-cover object-center scale-125 border-2 border-[#050A14]"
/>
          {/* Glow */}
          <motion.div
            animate={{ opacity: [0.12, 0.28, 0.12], scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-[-20px] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(0,245,212,0.25), transparent 70%)', zIndex: 0 }}
          />
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={fadeUp}
          custom={0.2}
          initial="hidden"
          animate="visible"
          className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-none mb-4"
        >
          {PERSONAL.firstName}
          <br />
          <span className="text-gradient">{PERSONAL.lastName}</span>
        </motion.h1>

        {/* Typing effect */}
        <motion.div
          variants={fadeUp}
          custom={0.3}
          initial="hidden"
          animate="visible"
          className="h-9 flex items-center justify-center gap-2 text-xl md:text-2xl font-semibold mb-4"
        >
          <span className="text-accent">{'<'}</span>
          <span className="text-white min-w-[22ch] text-left inline-block">
            {typedText}
            <span className="animate-pulse text-white ml-0.5">|</span>
          </span>
          <span className="text-accent">{'/>'}</span>
        </motion.div>

        {/* Sub-text */}
        <motion.p
          variants={fadeUp}
          custom={0.4}
          initial="hidden"
          animate="visible"
          className="text-[#64748B] text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
        >
          SDE Trainee at Rapipay &middot; B.Tech CSE (AI) &middot; KIET Group of Institutions
          <br />
          Building production-grade React apps &amp; ML solutions that scale.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={fadeUp}
          custom={0.5}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap gap-4 justify-center mb-10"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo('projects')}
            className="px-7 py-3.5 rounded-xl font-bold text-sm text-black cursor-pointer border-none"
            style={{ background: 'linear-gradient(135deg, #00F5D4, #7B61FF)', boxShadow: '0 0 30px rgba(0,245,212,0.35)' }}
          >
            View Projects
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo('contact')}
            className="px-7 py-3.5 rounded-xl font-bold text-sm text-[#E2E8F0] cursor-pointer bg-transparent"
            style={{ border: '1.5px solid #1E293B' }}
          >
            Contact Me
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-7 py-3.5 rounded-xl font-bold text-sm cursor-pointer"
            style={{ background: 'rgba(255,107,107,0.1)', color: '#FF6B6B', border: '1.5px solid rgba(255,107,107,0.35)' }}
          >
            Download Resume ↓
          </motion.button>
        </motion.div>

        {/* Social links */}
        <motion.div
          variants={fadeUp}
          custom={0.6}
          initial="hidden"
          animate="visible"
          className="flex items-center justify-center gap-4"
        >
          {SOCIALS.map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              whileHover={{ scale: 1.12, y: -3 }}
              className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg border border-[#1E293B] bg-[#0D1627] text-[#64748B] hover:text-white transition-colors no-underline"
            >
              <span className="text-accent">{s.icon}</span>
              {s.label}
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      {/* <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[0.65rem] text-[#64748B] tracking-widest uppercase">scroll</span>
        <div className="w-px h-10 rounded-full" style={{ background: 'linear-gradient(180deg, #00F5D4, transparent)' }} />
      </motion.div> */}
    </section>
  )
}
