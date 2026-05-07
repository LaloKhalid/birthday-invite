import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

// Uses the Web Audio API to generate a simple magical chime melody.
// No external audio file needed — works offline instantly.
export default function MusicToggle() {
  const [playing, setPlaying] = useState(false)
  const ctxRef = useRef(null)
  const intervalRef = useRef(null)
  const noteIndex = useRef(0)

  // A simple pentatonic scale — feels magical and pleasant for kids
  const notes = [523.25, 659.25, 783.99, 1046.50, 987.77, 783.99, 659.25, 523.25]

  function playNote(ctx, freq, time, duration = 0.3) {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, time)
    gain.gain.setValueAtTime(0, time)
    gain.gain.linearRampToValueAtTime(0.15, time + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(time)
    osc.stop(time + duration)
  }

  function startMusic() {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    ctxRef.current = ctx
    noteIndex.current = 0

    intervalRef.current = setInterval(() => {
      const freq = notes[noteIndex.current % notes.length]
      playNote(ctx, freq, ctx.currentTime)
      noteIndex.current += 1
    }, 420)
  }

  function stopMusic() {
    clearInterval(intervalRef.current)
    if (ctxRef.current) {
      ctxRef.current.close()
      ctxRef.current = null
    }
  }

  function toggle() {
    if (playing) {
      stopMusic()
    } else {
      startMusic()
    }
    setPlaying(p => !p)
  }

  useEffect(() => () => stopMusic(), [])

  return (
    <motion.button
      onClick={toggle}
      className="fixed bottom-5 right-5 z-50 w-12 h-12 rounded-full glass-card shadow-glow border border-white/60 flex items-center justify-center text-xl"
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.9 }}
      title={playing ? 'Mute music' : 'Play music'}
      animate={playing ? { boxShadow: ['0 0 12px rgba(212,175,55,0.4)', '0 0 24px rgba(212,175,55,0.8)', '0 0 12px rgba(212,175,55,0.4)'] } : {}}
      transition={{ duration: 1.5, repeat: Infinity }}
    >
      {playing ? '🔊' : '🔇'}
    </motion.button>
  )
}
