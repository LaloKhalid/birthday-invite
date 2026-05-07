import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SparkleParticles from '../ui/SparkleParticles'
import ConfettiEffect from '../ui/ConfettiEffect'

const TOTAL_STARS = 5
const STARS_NEEDED = 3

// Fixed positions for hidden stars (in % of container)
const STAR_POSITIONS = [
  { x: 12, y: 18, emoji: '⭐' },
  { x: 78, y: 12, emoji: '🌟' },
  { x: 55, y: 68, emoji: '✨' },
  { x: 20, y: 72, emoji: '💫' },
  { x: 82, y: 65, emoji: '⭐' },
]

function HiddenStar({ star, index, found, onFind }) {
  return (
    <AnimatePresence>
      {!found && (
        <motion.button
          key={`star-${index}`}
          className="absolute z-20 p-2 rounded-full focus:outline-none"
          style={{ left: `${star.x}%`, top: `${star.y}%`, transform: 'translate(-50%,-50%)' }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0.8, 1.1, 0.9, 1],
            opacity: 1,
            filter: ['brightness(1)', 'brightness(1.6)', 'brightness(1)'],
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.5 }}
          exit={{ scale: 2.5, opacity: 0, transition: { duration: 0.4 } }}
          onClick={() => onFind(index)}
          whileTap={{ scale: 1.5 }}
        >
          <span className="text-3xl sm:text-4xl select-none drop-shadow-lg">{star.emoji}</span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}

function ProgressDot({ filled }) {
  return (
    <motion.div
      className="rounded-full"
      style={{ width: 20, height: 20 }}
      animate={{
        background: filled ? '#FFD700' : 'rgba(255,182,193,0.3)',
        boxShadow: filled ? '0 0 12px #FFD700, 0 0 24px rgba(255,215,0,0.5)' : 'none',
        scale: filled ? [1, 1.3, 1] : 1,
      }}
      transition={{ duration: 0.4 }}
    />
  )
}

export default function MiniGame({ onComplete }) {
  const [found, setFound] = useState(new Set())
  const [showConfetti, setShowConfetti] = useState(false)
  const [done, setDone] = useState(false)
  const [burstPositions, setBurstPositions] = useState([])

  const handleFind = useCallback((index) => {
    if (found.has(index) || done) return

    const next = new Set(found)
    next.add(index)
    setFound(next)

    // Mini burst effect
    setBurstPositions(prev => [...prev, index])
    setTimeout(() => setBurstPositions(prev => prev.filter(i => i !== index)), 700)

    if (next.size >= STARS_NEEDED) {
      setShowConfetti(true)
      setTimeout(() => {
        setDone(true)
        setTimeout(onComplete, 1800)
      }, 400)
    }
  }, [found, done, onComplete])

  const collected = found.size
  const progress = Math.min(collected / STARS_NEEDED, 1)

  return (
    <motion.div
      className="relative min-h-screen flex flex-col items-center justify-start overflow-hidden bg-magical"
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -60 }}
      transition={{ duration: 0.5 }}
    >
      <SparkleParticles count={20} />
      <ConfettiEffect active={showConfetti} />

      {/* Header */}
      <motion.div
        className="relative z-10 text-center pt-10 pb-4 px-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-blush-300 mb-1">
          Mini-äventyr
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold shimmer-text">
          Hitta de gömda stjärnorna!
        </h2>
        <p className="mt-2 text-blush-300 text-sm sm:text-base">
          Tryck på <strong>{STARS_NEEDED}</strong> lysande stjärnor för att öppna Aryas inbjudan ✨
        </p>
      </motion.div>

      {/* Progress */}
      <motion.div
        className="relative z-10 flex items-center gap-3 mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        {Array.from({ length: STARS_NEEDED }, (_, i) => (
          <ProgressDot key={i} filled={i < collected} />
        ))}
        <span className="ml-2 text-sm text-blush-300 font-semibold">
          {collected} / {STARS_NEEDED}
        </span>
      </motion.div>

      {/* Game board */}
      <motion.div
        className="relative w-full max-w-sm sm:max-w-md mx-auto"
        style={{ height: '55vh', minHeight: 320 }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
      >
        {/* Decorative board background */}
        <div
          className="absolute inset-4 rounded-3xl glass-card shadow-card-lg border-2 border-white/50"
          style={{
            background: 'linear-gradient(135deg, rgba(255,240,252,0.7), rgba(255,248,228,0.7))',
          }}
        />

        {/* Decorative clouds/blobs */}
        {[
          { top: '15%', left: '60%', size: 90 },
          { top: '60%', left: '10%', size: 70 },
          { top: '75%', left: '65%', size: 60 },
        ].map((blob, i) => (
          <div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              top: blob.top, left: blob.left,
              width: blob.size, height: blob.size * 0.6,
              background: 'rgba(255,225,240,0.5)',
              filter: 'blur(10px)',
            }}
          />
        ))}

        {/* Stars */}
        {STAR_POSITIONS.map((star, i) => (
          <HiddenStar
            key={i}
            star={star}
            index={i}
            found={found.has(i)}
            onFind={handleFind}
          />
        ))}

        {/* Hint text inside board */}
        <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-none">
          <p className="text-xs text-blush-200 italic">
            👀 Titta noga... stjärnorna gömmer sig!
          </p>
        </div>
      </motion.div>

      {/* Done overlay */}
      <AnimatePresence>
        {done && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center"
            style={{ background: 'rgba(255,240,252,0.92)', backdropFilter: 'blur(8px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="text-8xl mb-4"
              animate={{ rotate: [0, -10, 10, -10, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 0.8 }}
            >
              🎉
            </motion.div>
            <h3 className="font-display text-4xl font-bold shimmer-text text-center">
              Du klarade det!
            </h3>
            <p className="mt-2 text-blush-400 text-lg">Öppnar Aryas överraskning…</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
