import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const SPARKLE_COUNT = 24

function randomBetween(a, b) {
  return a + Math.random() * (b - a)
}

function Sparkle({ id }) {
  const size = randomBetween(6, 16)
  const x = randomBetween(0, 100)
  const delay = randomBetween(0, 6)
  const duration = randomBetween(4, 9)
  const color = ['#FFD700', '#FFB6C1', '#DDA0DD', '#F5D563', '#FFDAB9'][Math.floor(Math.random() * 5)]

  return (
    <motion.div
      key={id}
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: '-10%' }}
      animate={{
        y: ['0vh', '110vh'],
        rotate: [0, 360],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
      </svg>
    </motion.div>
  )
}

export default function SparkleParticles({ count = SPARKLE_COUNT }) {
  const ids = Array.from({ length: count }, (_, i) => i)
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {ids.map(id => <Sparkle key={id} id={id} />)}
    </div>
  )
}
