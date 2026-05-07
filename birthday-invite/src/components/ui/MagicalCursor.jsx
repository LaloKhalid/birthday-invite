import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function MagicalCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [trails, setTrails] = useState([])
  const trailIdRef = useRef(0)

  useEffect(() => {
    const onMove = (e) => {
      const x = e.clientX
      const y = e.clientY
      setPos({ x, y })

      const id = ++trailIdRef.current
      setTrails(prev => [...prev, { id, x, y }])
      setTimeout(() => setTrails(prev => prev.filter(t => t.id !== id)), 600)
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const sparkleColors = ['#FFD700', '#FFB6C1', '#DDA0DD', '#F5D563', '#fff']

  return (
    <>
      {/* Main cursor */}
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        style={{ left: pos.x - 12, top: pos.y - 12 }}
        animate={{ left: pos.x - 12, top: pos.y - 12 }}
        transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24">
          <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"
            fill="#FFD700" stroke="#fff" strokeWidth="0.5" />
        </svg>
      </motion.div>

      {/* Trail sparkles */}
      <AnimatePresence>
        {trails.map((t, i) => (
          <motion.div
            key={t.id}
            className="fixed pointer-events-none z-[9998] rounded-full"
            style={{
              left: t.x - 4,
              top: t.y - 4,
              width: 8,
              height: 8,
              background: sparkleColors[i % sparkleColors.length],
            }}
            initial={{ scale: 1, opacity: 0.8 }}
            animate={{ scale: 0, opacity: 0, y: -20 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        ))}
      </AnimatePresence>
    </>
  )
}
