import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ConfettiEffect from '../ui/ConfettiEffect'
import SparkleParticles from '../ui/SparkleParticles'

const STAGES = ['confetti', 'chest', 'glow', 'done']

export default function RevealScreen({ onDone }) {
  const [stage, setStage] = useState('confetti')
  const [chestOpen, setChestOpen] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => { setStage('chest') }, 1200)
    const t2 = setTimeout(() => { setChestOpen(true); setStage('glow') }, 2400)
    const t3 = setTimeout(() => { setStage('done'); onDone() }, 4800)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onDone])

  return (
    <motion.div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-magical"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SparkleParticles count={40} />
      <ConfettiEffect active={stage === 'confetti' || stage === 'chest'} />

      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-6"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
      >
        {/* Treasure chest */}
        <motion.div
          className="relative mb-6"
          animate={chestOpen
            ? { y: [0, -20, 0], scale: [1, 1.1, 1] }
            : { y: [0, -8, 0] }
          }
          transition={{ duration: chestOpen ? 0.6 : 2, repeat: chestOpen ? 0 : Infinity, ease: 'easeInOut' }}
        >
          {/* Chest body */}
          <div className="relative" style={{ width: 160, height: 130 }}>
            {/* Lid */}
            <motion.div
              className="absolute top-0 left-0 right-0 rounded-t-2xl overflow-hidden"
              style={{
                height: 55,
                background: 'linear-gradient(135deg, #b8860b, #d4af37, #f5d563)',
                transformOrigin: 'bottom center',
                border: '3px solid #8B6914',
              }}
              animate={chestOpen ? { rotateX: -110, y: -10 } : { rotateX: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              {/* Lock decoration */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full"
                style={{ background: '#8B6914', border: '2px solid #f5d563' }} />
              {/* Shine */}
              <div className="absolute top-2 left-3 w-8 h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.3)' }} />
            </motion.div>

            {/* Body */}
            <div
              className="absolute bottom-0 left-0 right-0 rounded-b-2xl"
              style={{
                height: 80,
                background: 'linear-gradient(135deg, #8B6914, #b8860b, #d4af37)',
                border: '3px solid #8B6914',
                borderTop: 'none',
              }}
            >
              {/* Stripes */}
              {[20, 50, 80].map(x => (
                <div key={x} className="absolute top-0 bottom-0 w-1 rounded"
                  style={{ left: `${x}%`, background: 'rgba(139,105,20,0.5)' }} />
              ))}
            </div>

            {/* Glow when open */}
            <AnimatePresence>
              {chestOpen && (
                <motion.div
                  className="absolute -inset-8 rounded-full pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle, rgba(255,215,0,0.6) 0%, rgba(255,182,193,0.3) 50%, transparent 80%)',
                  }}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: [0, 1, 0.7], scale: [0.5, 1.4, 1.2] }}
                  transition={{ duration: 1 }}
                />
              )}
            </AnimatePresence>
          </div>

          {/* Gems bursting out when open */}
          <AnimatePresence>
            {chestOpen && ['💎', '✨', '👑', '🌟', '💫', '🎀'].map((gem, i) => (
              <motion.span
                key={gem}
                className="absolute text-2xl pointer-events-none"
                style={{ left: '50%', top: '20%' }}
                initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                animate={{
                  x: (i % 2 === 0 ? 1 : -1) * (40 + i * 25),
                  y: -(60 + i * 15),
                  opacity: [1, 1, 0],
                  scale: [0, 1.4, 0],
                  rotate: i * 60,
                }}
                transition={{ duration: 1.5, delay: i * 0.08, ease: 'easeOut' }}
              >
                {gem}
              </motion.span>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Text */}
        <motion.h2
          className="font-display text-4xl sm:text-5xl font-bold shimmer-text mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          {chestOpen ? 'Your Invitation!' : 'A Magical Surprise!'}
        </motion.h2>

        <motion.p
          className="text-blush-300 text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          {chestOpen ? 'Revealing the magic…' : 'Opening the treasure chest…'}
        </motion.p>

        {/* Loading dots */}
        <div className="flex gap-2 mt-6">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              className="w-3 h-3 rounded-full"
              style={{ background: '#FFD700' }}
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.3 }}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
