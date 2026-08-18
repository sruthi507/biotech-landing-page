import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  inverted?: boolean
}

const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = 'left',
  inverted = false,
}: SectionHeadingProps) => {
  const reducedMotion = useReducedMotion()
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      <motion.p
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-teal-400"
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl ${
          inverted ? 'text-white' : 'text-theme'
        }`}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            inverted ? 'text-slate-200' : 'text-theme-muted'
          }`}
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}

export default SectionHeading
