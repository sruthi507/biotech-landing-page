import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

type ButtonProps = {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  onClick?: () => void
}

const variants = {
  primary:
    'bg-gradient-to-r from-teal-500 to-cyan-500 text-nova-950 font-semibold hover:shadow-[0_0_30px_rgba(45,212,191,0.4)]',
  secondary:
    'glass-panel text-teal-500 hover:border-teal-500/40 hover:bg-theme-hover',
  ghost: 'text-theme-soft hover:text-teal-400',
}

const Button = ({
  children,
  href,
  variant = 'primary',
  className = '',
  onClick,
}: ButtonProps) => {
  const reducedMotion = useReducedMotion()
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400'

  const content = (
    <motion.span
      className={`${base} ${variants[variant]} ${className}`}
      whileHover={reducedMotion ? undefined : { scale: 1.03 }}
      whileTap={reducedMotion ? undefined : { scale: 0.98 }}
    >
      {children}
    </motion.span>
  )

  if (href) {
    return (
      <a href={href} className="inline-block">
        {content}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className="inline-block border-0 bg-transparent p-0">
      {content}
    </button>
  )
}

export default Button
