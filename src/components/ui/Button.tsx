import type { MouseEvent, ReactNode } from 'react'
import { motion } from 'framer-motion'
import { FOCUS_RING } from '../../constants/a11y'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { scrollToSection } from '../../utils/scrollToSection'

type ButtonProps = {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  onClick?: (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void
}

const variants = {
  primary:
    'bg-gradient-to-r from-teal-500 to-cyan-500 text-nova-950 font-semibold hover:shadow-[0_0_30px_rgba(45,212,191,0.4)]',
  secondary:
    'glass-panel text-teal-500 hover:border-teal-500/40 hover:bg-theme-hover',
  ghost: 'text-theme-soft hover:text-teal-400',
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm transition-all duration-300'

const Button = ({
  children,
  href,
  variant = 'primary',
  className = '',
  onClick,
}: ButtonProps) => {
  const reducedMotion = useReducedMotion()
  const styles = `${base} ${FOCUS_RING} ${variants[variant]} ${className}`

  const motionProps = {
    className: styles,
    whileHover: reducedMotion ? undefined : { scale: 1.03 },
    whileTap: reducedMotion ? undefined : { scale: 0.98 },
  }

  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!href?.startsWith('#')) return

    event.preventDefault()

    if (onClick) {
      onClick(event)
      return
    }

    scrollToSection(href)
  }

  if (href) {
    return (
      <motion.a href={href} onClick={handleAnchorClick} {...motionProps}>
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button type="button" onClick={onClick} {...motionProps}>
      {children}
    </motion.button>
  )
}

export default Button
