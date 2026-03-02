import { motion } from 'framer-motion'
import { useMemo } from 'react'

const COLORS = ['#00F5D4', '#7B61FF', '#FF6B6B']

export default function ParticleField({ count = 55 }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x:    Math.random() * 100,
        y:    Math.random() * 100,
        size: Math.random() * 2.5 + 0.5,
        dur:  Math.random() * 12 + 8,
        delay: Math.random() * 6,
        color: COLORS[i % 3],
      })),
    [count]
  )

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Dot grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,245,212,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,212,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Animated particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top:  `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            opacity: 0.3,
          }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}
