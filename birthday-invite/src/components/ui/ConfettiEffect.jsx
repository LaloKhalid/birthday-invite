import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

function randomBetween(a, b) { return a + Math.random() * (b - a) }

const COLORS = ['#FFD700', '#FFB6C1', '#DDA0DD', '#87CEEB', '#98FB98', '#F5D563', '#FFDAB9', '#FF69B4']
const SHAPES = ['circle', 'square', 'star']

function Piece({ color, shape, startX }) {
  const size = randomBetween(8, 16)
  const targetX = randomBetween(-200, 200)
  const duration = randomBetween(2, 4)
  const delay = randomBetween(0, 0.8)

  return (
    <motion.div
      className="fixed pointer-events-none z-50"
      style={{
        left: startX,
        top: '40%',
        width: size,
        height: size,
        background: color,
        borderRadius: shape === 'circle' ? '50%' : shape === 'square' ? '2px' : '0',
        clipPath: shape === 'star'
          ? 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)'
          : undefined,
      }}
      initial={{ y: 0, x: 0, opacity: 1, rotate: 0, scale: 1 }}
      animate={{
        y: [0, -120, 400],
        x: [0, targetX],
        opacity: [1, 1, 0],
        rotate: [0, randomBetween(-360, 360)],
        scale: [1, randomBetween(0.5, 1.5), 0],
      }}
      transition={{ duration, delay, ease: 'easeOut' }}
    />
  )
}

export default function ConfettiEffect({ active }) {
  if (!active) return null

  const pieces = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    color: COLORS[i % COLORS.length],
    shape: SHAPES[i % SHAPES.length],
    startX: `${randomBetween(5, 95)}vw`,
  }))

  return (
    <>
      {pieces.map(p => (
        <Piece key={p.id} color={p.color} shape={p.shape} startX={p.startX} />
      ))}
    </>
  )
}
