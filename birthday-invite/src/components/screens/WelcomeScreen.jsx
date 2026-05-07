import { motion } from 'framer-motion'
import SparkleParticles from '../ui/SparkleParticles'

const balloonColors = [
  '#FFB6C1', '#FFD700', '#DDA0DD', '#87CEEB', '#98FB98',
  '#FF69B4', '#FFA07A', '#E6E6FA',
]

function Balloon({ color, x, delay }) {
  return (
    <motion.div
      className="absolute pointer-events-none select-none"
      style={{ left: `${x}%`, bottom: '-60px' }}
      animate={{ y: [0, -120, -20, -140, 0], x: [0, 10, -10, 5, 0] }}
      transition={{ duration: 8 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <svg width="44" height="60" viewBox="0 0 44 60">
        <ellipse cx="22" cy="22" rx="18" ry="22" fill={color} opacity="0.9" />
        <ellipse cx="16" cy="14" rx="5" ry="4" fill="white" opacity="0.35" />
        <line x1="22" y1="44" x2="22" y2="60" stroke={color} strokeWidth="1.5" />
      </svg>
    </motion.div>
  )
}

function FloatingStar({ x, y, size, delay, color }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%` }}
      animate={{ y: [0, -18, 0], rotate: [0, 20, -20, 0], scale: [1, 1.2, 1] }}
      transition={{ duration: 4 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
      </svg>
    </motion.div>
  )
}

const stars = [
  { x: 8, y: 10, size: 28, delay: 0, color: '#FFD700' },
  { x: 85, y: 8, size: 22, delay: 1, color: '#FFB6C1' },
  { x: 20, y: 75, size: 18, delay: 2, color: '#DDA0DD' },
  { x: 70, y: 70, size: 24, delay: 0.5, color: '#F5D563' },
  { x: 50, y: 5, size: 14, delay: 1.5, color: '#FFB6C1' },
  { x: 92, y: 45, size: 20, delay: 3, color: '#FFD700' },
  { x: 5, y: 50, size: 16, delay: 2.5, color: '#DDA0DD' },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120, damping: 14 } },
}

export default function WelcomeScreen({ guestName, onStart }) {
  return (
    <motion.div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-magical px-6 py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6 }}
    >
      <SparkleParticles count={30} />

      {/* Balloons */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {balloonColors.map((color, i) => (
          <Balloon key={i} color={color} x={8 + i * 12} delay={i * 0.8} />
        ))}
      </div>

      {/* Corner stars */}
      {stars.map((s, i) => <FloatingStar key={i} {...s} />)}

      {/* Glowing backdrop circle */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 420,
          height: 420,
          background: 'radial-gradient(circle, rgba(255,215,0,0.18) 0%, rgba(255,182,193,0.12) 60%, transparent 100%)',
        }}
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="relative z-10 flex flex-col items-center text-center max-w-lg"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Crown emoji */}
        <motion.div variants={item} className="text-6xl mb-2 float-animation">👑</motion.div>

        {/* Guest greeting */}
        <motion.p
          variants={item}
          className="text-blush-300 font-semibold text-sm tracking-widest uppercase mb-3"
        >
          Hello {guestName}! You've been invited ✨
        </motion.p>

        {/* Main title */}
        <motion.h1
          variants={item}
          className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-2"
        >
          <span className="shimmer-text">Arya's Magical</span>
          <br />
          <span className="text-blush-400">10th Birthday</span>
        </motion.h1>

        <motion.h2
          variants={item}
          className="font-display text-2xl sm:text-3xl text-gold-500 italic mb-6"
        >
          Adventure ✨
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          variants={item}
          className="text-blush-300 text-base sm:text-lg mb-10 leading-relaxed"
        >
          A magical world awaits you.<br />
          Are you ready to begin?
        </motion.p>

        {/* CTA button */}
        <motion.button
          variants={item}
          onClick={onStart}
          className="glow-button relative px-10 py-4 rounded-full font-bold text-lg text-white shadow-glow-lg overflow-hidden transition-transform active:scale-95"
          style={{
            background: 'linear-gradient(135deg, #f5d563, #d4af37, #FFB6C1)',
          }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10">🌟 Start the Adventure 🌟</span>
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ background: 'rgba(255,255,255,0.15)' }}
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          />
        </motion.button>

        {/* Decorative sparkles under button */}
        <motion.div variants={item} className="mt-8 flex gap-3 text-2xl">
          {['✨', '🌸', '💫', '🌸', '✨'].map((e, i) => (
            <motion.span
              key={i}
              className="twinkle-animation"
              style={{ animationDelay: `${i * 0.3}s` }}
            >
              {e}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
