import type { MouseEvent, ReactNode } from 'react'
import { FOCUS_RING } from '../../constants/a11y'
import { scrollToSection } from '../../utils/scrollToSection'

type NavLinkProps = {
  href: string
  children: ReactNode
  className?: string
  onNavigate?: (href: string) => void
  ariaCurrent?: boolean
}

const NavLink = ({
  href,
  children,
  className = '',
  onNavigate,
  ariaCurrent,
}: NavLinkProps) => {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()

    if (onNavigate) {
      onNavigate(href)
      return
    }

    scrollToSection(href)
  }

  return (
    <a
      href={href}
      className={`${FOCUS_RING} ${className}`}
      onClick={handleClick}
      aria-current={ariaCurrent ? 'page' : undefined}
    >
      {children}
    </a>
  )
}

export default NavLink
