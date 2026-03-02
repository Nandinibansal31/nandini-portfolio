import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { loaderVariants } from '../../utils/animations'

export default function Loader({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2200)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      variants={loaderVariants}
      initial="initial"
      exit="exit"
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
      style={{ background: '#050A14' }}
    >
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-6"
      >
        {/* Logo */}
        <div className="text-6xl font-black text-white tracking-tight">
          NB<span className="text-accent">.</span>
        </div>

        {/* Progress bar */}
        <div className="w-52 h-[2px] rounded-full overflow-hidden" style={{ background: '#1E293B' }}>
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #00F5D4, #7B61FF)' }}
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
          />
        </div>

        <p className="text-[0.65rem] tracking-[0.3em] uppercase text-[#64748B]">
          Loading Portfolio...
        </p>
      </motion.div>
    </motion.div>
  )
}
