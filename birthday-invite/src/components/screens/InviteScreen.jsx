import { useState } from 'react'
import { motion } from 'framer-motion'
import SparkleParticles from '../ui/SparkleParticles'
import CountdownTimer from '../ui/CountdownTimer'
import ConfettiEffect from '../ui/ConfettiEffect'
import { partyData } from '../../data/partyData'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const card = {
  hidden: { opacity: 0, y: 40, scale: 0.92 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 100, damping: 14 } },
}

function DetailCard({ icon, label, value, gradient }) {
  return (
    <motion.div
      variants={card}
      className="glass-card rounded-3xl p-5 shadow-card border border-white/60 relative overflow-hidden"
      whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(255,182,193,0.3)' }}
    >
      {/* Shimmer bar */}
      <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl" style={{ background: gradient }} />
      <div className="flex items-start gap-4">
        <span className="text-3xl flex-shrink-0">{icon}</span>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-gold-500 mb-0.5">{label}</p>
          <p className="font-body font-semibold text-blush-400 text-base leading-snug">{value}</p>
        </div>
      </div>
    </motion.div>
  )
}

const DETAILS = [
  {
    icon: '📅',
    label: 'Date',
    value: partyData.date,
    gradient: 'linear-gradient(90deg, #FFB6C1, #FFD700)',
  },
  {
    icon: '⏰',
    label: 'Time',
    value: partyData.time,
    gradient: 'linear-gradient(90deg, #DDA0DD, #FFB6C1)',
  },
  {
    icon: '📍',
    label: 'Location',
    value: `${partyData.location}\n${partyData.address}`,
    gradient: 'linear-gradient(90deg, #F5D563, #FFB6C1)',
  },
  {
    icon: '👗',
    label: 'Dress Code',
    value: partyData.dressCode,
    gradient: 'linear-gradient(90deg, #DDA0DD, #F5D563)',
  },
  {
    icon: '💌',
    label: 'RSVP By',
    value: partyData.rsvpBy,
    gradient: 'linear-gradient(90deg, #FFB6C1, #DDA0DD)',
  },
]

export default function InviteScreen({ guestName }) {
  const [rsvpSent, setRsvpSent] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  function handleRSVP() {
    setShowConfetti(true)
    setRsvpSent(true)
    setTimeout(() => setShowConfetti(false), 4000)
  }

  return (
    <motion.div
      className="relative min-h-screen overflow-y-auto overflow-x-hidden bg-magical pb-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SparkleParticles count={25} />
      <ConfettiEffect active={showConfetti} />

      <motion.div
        className="relative z-10 max-w-md mx-auto px-4 pt-10"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Header card */}
        <motion.div
          variants={card}
          className="glass-card rounded-4xl p-8 mb-5 text-center shadow-card-lg border border-white/60 relative overflow-hidden"
        >
          {/* Animated gradient border top */}
          <div className="absolute top-0 left-0 right-0 h-1.5 rounded-t-4xl"
            style={{ background: 'linear-gradient(90deg, #FFD700, #FFB6C1, #DDA0DD, #FFD700)', backgroundSize: '200% auto', animation: 'shimmer 3s linear infinite' }} />

          <motion.div
            className="text-5xl mb-3"
            animate={{ rotate: [0, -8, 8, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            🎂
          </motion.div>

          <p className="text-xs font-semibold uppercase tracking-widest text-blush-300 mb-1">
            You're Invited
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight mb-1">
            <span className="shimmer-text">Arya's</span>{' '}
            <span className="text-blush-400">Magical</span>
          </h1>
          <h2 className="font-display text-2xl text-gold-500 italic mb-3">10th Birthday Party ✨</h2>

          <div className="rounded-2xl px-4 py-2 inline-block"
            style={{ background: 'linear-gradient(135deg, rgba(255,215,0,0.15), rgba(255,182,193,0.15))' }}>
            <p className="text-blush-400 font-semibold text-sm">
              Hello <span className="shimmer-text font-bold">{guestName}</span>!
              Arya has saved a special spot just for you 🌸
            </p>
          </div>
        </motion.div>

        {/* Detail cards */}
        {DETAILS.map((d) => (
          <motion.div key={d.label} variants={card} className="mb-3">
            <DetailCard {...d} />
          </motion.div>
        ))}

        {/* Countdown */}
        <motion.div
          variants={card}
          className="glass-card rounded-3xl p-6 mb-5 shadow-card border border-white/60"
        >
          <CountdownTimer />
        </motion.div>

        {/* RSVP section */}
        <motion.div
          variants={card}
          className="glass-card rounded-3xl p-6 mb-5 shadow-card border border-white/60 text-center"
        >
          {rsvpSent ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 150 }}
            >
              <p className="text-4xl mb-2">🎉</p>
              <h3 className="font-display text-2xl font-bold text-blush-400 mb-1">See you there!</h3>
              <p className="text-blush-300 text-sm">Arya can't wait to celebrate with you!</p>
            </motion.div>
          ) : (
            <>
              <p className="text-xs font-bold uppercase tracking-widest text-gold-500 mb-1">RSVP</p>
              <p className="text-blush-300 text-sm mb-4">
                Please let us know you're coming by <strong>{partyData.rsvpBy}</strong>
              </p>
              <motion.button
                onClick={handleRSVP}
                className="glow-button w-full py-4 rounded-2xl font-bold text-white text-lg shadow-glow-lg"
                style={{ background: 'linear-gradient(135deg, #FFB6C1, #d4af37, #DDA0DD)' }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                💌 Yes, I'll Be There! 💌
              </motion.button>
              <p className="mt-3 text-xs text-blush-200">
                or email: <a href={`mailto:${partyData.rsvpEmail}`}
                  className="text-blush-300 underline">{partyData.rsvpEmail}</a>
              </p>
            </>
          )}
        </motion.div>

        {/* Footer */}
        <motion.div variants={card} className="text-center">
          <p className="text-blush-200 text-xs">
            Made with 💖 for Arya's magical day
          </p>
          <div className="flex justify-center gap-2 mt-2 text-xl">
            {['🌸', '✨', '👑', '✨', '🌸'].map((e, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3, ease: 'easeInOut' }}
              >
                {e}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
