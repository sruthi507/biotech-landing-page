import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const STRAND_POINTS = 24

function generateHelixPoints(offset: number) {
  return Array.from({ length: STRAND_POINTS }, (_, i) => {
    const t = i / (STRAND_POINTS - 1)
    const angle = t * Math.PI * 4 + offset
    return {
      x: 50 + Math.sin(angle) * 18,
      y: 8 + t * 84,
      id: i,
    }
  })
}

const DnaHelix = () => {
  const reducedMotion = useReducedMotion()
  const strandA = generateHelixPoints(0)
  const strandB = generateHelixPoints(Math.PI)

  return (
    <div className="relative mx-auto aspect-square w-full max-w-md" aria-hidden="true">
      <div className="absolute inset-0 rounded-full bg-teal-500/10 blur-3xl" />
      <svg viewBox="0 0 100 100" className="relative h-full w-full">
        <defs>
          <linearGradient id="helixGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2dd4bf" />
            <stop offset="50%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {strandA.map((point, i) => {
          const partner = strandB[i]
          return (
            <motion.line
              key={`bond-${point.id}`}
              x1={point.x}
              y1={point.y}
              x2={partner.x}
              y2={partner.y}
              stroke="url(#helixGrad)"
              strokeWidth="0.3"
              opacity={0.4}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: reducedMotion ? 0 : 1.5,
                delay: i * 0.05,
                ease: 'easeOut',
              }}
            />
          )
        })}

        {[strandA, strandB].map((strand, strandIndex) =>
          strand.map((point, i) => (
            <motion.circle
              key={`node-${strandIndex}-${point.id}`}
              cx={point.x}
              cy={point.y}
              r={i % 3 === 0 ? 1.8 : 1.2}
              fill={i % 3 === 0 ? '#22d3ee' : '#2dd4bf'}
              filter="url(#glow)"
              animate={
                reducedMotion
                  ? undefined
                  : {
                      cy: [point.y, point.y + (strandIndex === 0 ? 1 : -1), point.y],
                    }
              }
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.1,
                ease: 'easeInOut',
              }}
            />
          )),
        )}

        <motion.ellipse
          cx="50"
          cy="50"
          rx="22"
          ry="42"
          fill="none"
          stroke="url(#helixGrad)"
          strokeWidth="0.5"
          opacity="0.2"
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '50px 50px' }}
        />
      </svg>
    </div>
  )
}

export default DnaHelix
