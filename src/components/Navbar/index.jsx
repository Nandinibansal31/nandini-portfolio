import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { navVariants } from '../../utils/animations'

const NAV_ITEMS = ['About', 'Experience', 'Projects', 'Skills', 'Achievements', 'Certifications', 'Contact']

function scrollTo(id) {
  document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar({ darkMode, setDarkMode }) {
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleNavClick = (item) => {
    scrollTo(item)
    setMobileOpen(false)
  }

  return (
    <motion.nav
      variants={navVariants}
      initial="hidden"
      animate="visible"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background:    scrolled ? 'rgba(5,10,20,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)'        : 'none',
        borderBottom:  scrolled ? '1px solid #1E293B'  : 'none',
      }}
    >
      {/* Desktop nav */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.span
          whileHover={{ scale: 1.05 }}
          onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
          className="font-black text-xl tracking-tight text-accent cursor-pointer"
        >
          NB<span className="text-white">.</span>
        </motion.span>

        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <motion.button
              key={item}
              onClick={() => handleNavClick(item)}
              className="text-sm font-semibold text-[#64748B] hover:text-white transition-colors relative group bg-transparent border-none cursor-pointer"
              whileHover={{ color: '#fff' }}
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-px group-hover:w-full transition-all duration-300 bg-accent" />
            </motion.button>
          ))}

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setDarkMode(!darkMode)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-sm border border-[#1E293B] bg-[#0D1627] cursor-pointer"
          >
            {darkMode ? '☀️' : '🌙'}
          </motion.button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white text-2xl bg-transparent border-none cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-[#1E293B] px-6 py-4 space-y-3"
            style={{ background: 'rgba(5,10,20,0.97)' }}
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => handleNavClick(item)}
                className="block w-full text-left text-sm font-semibold py-2 text-[#E2E8F0] bg-transparent border-none cursor-pointer hover:text-accent transition-colors"
              >
                {item}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
