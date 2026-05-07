import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { partyData } from '../../data/partyData'

function TimeUnit({ value, label }) {
  return (
    <motion.div
      className="flex flex-col items-center"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
    >
      <div className="glass-card rounded-2xl px-4 py-3 min-w-[64px] text-center shadow-card border border-white/60">
        <span className="font-display text-3xl font-bold shimmer-text block">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="mt-2 text-xs font-semibold uppercase tracking-widest text-blush-300">{label}</span>
    </motion.div>
  )
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(calcTimeLeft())

  function calcTimeLeft() {
    const diff = new Date(partyData.partyDateTime) - new Date()
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, past: true }
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
      past: false,
    }
  }

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(calcTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  if (timeLeft.past) {
    return (
      <p className="text-center font-display text-xl text-blush-300 italic">
        🎉 The party has begun!
      </p>
    )
  }

  return (
    <div className="text-center">
      <p className="text-sm font-semibold text-gold-500 uppercase tracking-widest mb-4">
        ✨ Countdown to the Magic ✨
      </p>
      <div className="flex gap-3 justify-center">
        <TimeUnit value={timeLeft.days} label="Days" />
        <TimeUnit value={timeLeft.hours} label="Hours" />
        <TimeUnit value={timeLeft.minutes} label="Mins" />
        <TimeUnit value={timeLeft.seconds} label="Secs" />
      </div>
    </div>
  )
}
