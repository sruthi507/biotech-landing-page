import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_LINKS } from '../../data/content'
import { MOBILE_MENU_ID, FOCUS_RING, TOUCH_TARGET } from '../../constants/a11y'
import { useEscapeKey } from '../../hooks/useEscapeKey'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { scrollToSection } from '../../utils/scrollToSection'
import Button from '../ui/Button'
import NavLink from '../ui/NavLink'
import ThemeToggle from '../ui/ThemeToggle'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pendingScrollRef = useRef<string | null>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useEffect(() => {
    if (!mobileOpen && pendingScrollRef.current) {
      const href = pendingScrollRef.current
      pendingScrollRef.current = null
      requestAnimationFrame(() => scrollToSection(href))
    }
  }, [mobileOpen])

  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false)
    requestAnimationFrame(() => menuButtonRef.current?.focus())
  }, [])

  useFocusTrap(mobileMenuRef, mobileOpen)
  useEscapeKey(mobileOpen, closeMobileMenu)

  const handleNavigate = (href: string) => {
    if (mobileOpen) {
      pendingScrollRef.current = href
      setMobileOpen(false)
      return
    }

    scrollToSection(href)
  }

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    href: string,
  ) => {
    event.preventDefault()
    handleNavigate(href)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 theme-transition ${
        scrolled
          ? 'glass-panel border-b border-theme-subtle py-3 shadow-[var(--theme-nav-shadow)]'
          : 'bg-transparent py-5'
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <NavLink
          href="#hero"
          className="group flex items-center gap-2.5 rounded-lg"
          onNavigate={handleNavigate}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500/20 to-cyan-500/20 ring-1 ring-teal-500/30">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-teal-400" aria-hidden="true">
              <path
                d="M12 4c-3 4-6 8-6 12a6 6 0 1 0 12 0c0-4-3-8-6-12z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-theme">
            Helix<span className="text-teal-400">Nova</span>
          </span>
        </NavLink>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <NavLink
                href={link.href}
                className="text-sm text-theme-muted transition-colors hover:text-teal-400"
                onNavigate={handleNavigate}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <Button href="#contact" variant="primary">
            Partner With Us
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            className={`${TOUCH_TARGET} ${FOCUS_RING} rounded-lg text-theme-soft`}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls={MOBILE_MENU_ID}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              {mobileOpen ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={mobileMenuRef}
            id={MOBILE_MENU_ID}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-theme-subtle bg-theme-secondary/80 backdrop-blur-sm md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <NavLink
                    href={link.href}
                    className="block rounded-lg px-3 py-2.5 text-theme-soft hover:bg-theme-hover hover:text-teal-400"
                    onNavigate={handleNavigate}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li className="pt-2">
                <Button
                  href="#contact"
                  variant="primary"
                  className="w-full"
                  onClick={(event) => handleNavClick(event, '#contact')}
                >
                  Partner With Us
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
export default Navbar
